import os
import pandas as pd
import numpy as np
from flask import Flask, render_template, request, jsonify, send_file
from werkzeug.utils import secure_filename
from sklearn.linear_model import LinearRegression
from datetime import datetime, timedelta
import matplotlib
matplotlib.use('Agg')  # Backend non-interactif pour Flask
import matplotlib.pyplot as plt
import io
import base64

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max
app.config['ALLOWED_EXTENSIONS'] = {'csv'}

# Créer le dossier uploads s'il n'existe pas
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

def allowed_file(filename):
    """Vérifie si le fichier a une extension autorisée"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in app.config['ALLOWED_EXTENSIONS']

def clean_and_prepare_data(df):
    """
    Nettoie et prépare les données pour l'entraînement
    """
    # Copie du dataframe
    df_clean = df.copy()
    
    # Convertir la colonne date en datetime
    if 'date' in df_clean.columns:
        df_clean['date'] = pd.to_datetime(df_clean['date'], errors='coerce')
    elif 'Date' in df_clean.columns:
        df_clean['date'] = pd.to_datetime(df_clean['Date'], errors='coerce')
        df_clean = df_clean.rename(columns={'Date': 'date'})
    
    # Normaliser le nom de la colonne sales
    if 'sales' in df_clean.columns:
        pass
    elif 'Sales' in df_clean.columns:
        df_clean = df_clean.rename(columns={'Sales': 'sales'})
    elif 'ventes' in df_clean.columns:
        df_clean = df_clean.rename(columns={'ventes': 'sales'})
    
    # Supprimer les lignes avec des dates ou sales invalides
    df_clean = df_clean.dropna(subset=['date', 'sales'])
    
    # Trier par date
    df_clean = df_clean.sort_values('date').reset_index(drop=True)
    
    # Supprimer les doublons de dates
    df_clean = df_clean.drop_duplicates(subset=['date'], keep='first')
    
    # Convertir sales en numérique
    df_clean['sales'] = pd.to_numeric(df_clean['sales'], errors='coerce')
    df_clean = df_clean.dropna(subset=['sales'])
    
    # Créer une colonne numérique pour les jours (jours depuis la première date)
    if len(df_clean) > 0:
        df_clean['days'] = (df_clean['date'] - df_clean['date'].min()).dt.days
    
    return df_clean

def train_model(df):
    """
    Entraîne un modèle de régression linéaire
    """
    if len(df) < 2:
        raise ValueError("Pas assez de données pour entraîner le modèle (minimum 2 points)")
    
    # Préparer les données
    X = df[['days']].values
    y = df['sales'].values
    
    # Entraîner le modèle
    model = LinearRegression()
    model.fit(X, y)
    
    return model

def predict_future(model, last_date, last_days, n_days=7):
    """
    Prédit les ventes pour les n prochains jours
    """
    # Calculer les jours pour les prédictions
    future_days = np.array([[last_days + i] for i in range(1, n_days + 1)])
    
    # Faire les prédictions
    predictions = model.predict(future_days)
    
    # Créer les dates futures
    future_dates = [last_date + timedelta(days=i) for i in range(1, n_days + 1)]
    
    # Créer un dataframe avec les prédictions
    predictions_df = pd.DataFrame({
        'date': future_dates,
        'predicted_sales': predictions
    })
    
    return predictions_df

@app.route('/')
def index():
    """Page d'accueil"""
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    """Gère l'upload du fichier CSV"""
    if 'file' not in request.files:
        return jsonify({'error': 'Aucun fichier fourni'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'Aucun fichier sélectionné'}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        try:
            # Lire le CSV
            df = pd.read_csv(filepath)
            
            # Vérifier les colonnes requises
            required_cols = ['date', 'sales', 'Date', 'Sales', 'ventes']
            if not any(col in df.columns for col in required_cols):
                return jsonify({'error': 'Le CSV doit contenir les colonnes "date" et "sales"'}), 400
            
            # Nettoyer et préparer les données
            df_clean = clean_and_prepare_data(df)
            
            if len(df_clean) < 2:
                return jsonify({'error': 'Pas assez de données valides après nettoyage (minimum 2 points)'}), 400
            
            # Entraîner le modèle
            model = train_model(df_clean)
            
            # Obtenir le nombre de jours pour la prédiction
            n_days = int(request.form.get('n_days', 7))
            
            # Faire les prédictions
            last_date = df_clean['date'].max()
            last_days = df_clean['days'].max()
            predictions_df = predict_future(model, last_date, last_days, n_days)
            
            # Calculer les métriques du modèle
            X_train = df_clean[['days']].values
            y_train = df_clean['sales'].values
            y_pred_train = model.predict(X_train)
            
            # R² score
            from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error
            r2 = r2_score(y_train, y_pred_train)
            mae = mean_absolute_error(y_train, y_pred_train)
            rmse = np.sqrt(mean_squared_error(y_train, y_pred_train))
            
            # Préparer les données pour le graphique
            # Créer un graphique
            plt.figure(figsize=(12, 6))
            
            # Données historiques
            plt.plot(df_clean['date'], df_clean['sales'], 'o-', label='Données historiques', color='blue', markersize=4)
            
            # Prédictions
            plt.plot(predictions_df['date'], predictions_df['predicted_sales'], 's-', label='Prédictions', color='red', markersize=5)
            
            # Ligne de régression
            all_dates = pd.concat([df_clean['date'], predictions_df['date']])
            all_days = pd.concat([df_clean['days'], pd.Series([last_days + i for i in range(1, n_days + 1)])])
            all_days_sorted = sorted(all_days)
            regression_line = model.predict(np.array([[d] for d in all_days_sorted]))
            all_dates_sorted = [df_clean['date'].min() + timedelta(days=int(d)) for d in all_days_sorted]
            plt.plot(all_dates_sorted, regression_line, '--', label='Régression linéaire', color='green', alpha=0.5)
            
            plt.xlabel('Date')
            plt.ylabel('Ventes')
            plt.title('Prédiction des Ventes - Régression Linéaire')
            plt.legend()
            plt.grid(True, alpha=0.3)
            plt.xticks(rotation=45)
            plt.tight_layout()
            
            # Convertir le graphique en image base64
            img_buffer = io.BytesIO()
            plt.savefig(img_buffer, format='png', dpi=100)
            img_buffer.seek(0)
            img_base64 = base64.b64encode(img_buffer.read()).decode('utf-8')
            plt.close()
            
            # Préparer les données pour le JSON
            result = {
                'success': True,
                'historical_data': df_clean[['date', 'sales']].to_dict('records'),
                'predictions': predictions_df.to_dict('records'),
                'metrics': {
                    'r2_score': round(r2, 4),
                    'mae': round(mae, 2),
                    'rmse': round(rmse, 2),
                    'coefficient': round(model.coef_[0], 4),
                    'intercept': round(model.intercept_, 2)
                },
                'chart': img_base64,
                'n_days': n_days
            }
            
            # Sauvegarder les prédictions pour l'export
            predictions_filepath = os.path.join(app.config['UPLOAD_FOLDER'], 'predictions.csv')
            predictions_df.to_csv(predictions_filepath, index=False)
            
            return jsonify(result)
            
        except Exception as e:
            return jsonify({'error': f'Erreur lors du traitement: {str(e)}'}), 500
        finally:
            # Supprimer le fichier uploadé après traitement
            if os.path.exists(filepath):
                os.remove(filepath)
    
    return jsonify({'error': 'Type de fichier non autorisé. Utilisez un fichier CSV.'}), 400

@app.route('/export')
def export_predictions():
    """Exporte les prédictions en CSV"""
    predictions_filepath = os.path.join(app.config['UPLOAD_FOLDER'], 'predictions.csv')
    
    if os.path.exists(predictions_filepath):
        return send_file(predictions_filepath, as_attachment=True, download_name='predictions.csv', mimetype='text/csv')
    else:
        return jsonify({'error': 'Aucune prédiction disponible'}), 404

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
