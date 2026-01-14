document.addEventListener('DOMContentLoaded', function() {
    const uploadForm = document.getElementById('uploadForm');
    const fileInput = document.getElementById('fileInput');
    const submitBtn = document.getElementById('submitBtn');
    const loader = document.getElementById('loader');
    const errorMessage = document.getElementById('errorMessage');
    const resultsSection = document.getElementById('resultsSection');
    const exportBtn = document.getElementById('exportBtn');

    // Mettre à jour le texte du label du fichier
    fileInput.addEventListener('change', function(e) {
        const fileName = e.target.files[0]?.name || 'Choisir un fichier CSV';
        const fileText = document.querySelector('.file-text');
        if (fileText) {
            fileText.textContent = fileName;
        }
    });

    // Gérer la soumission du formulaire
    uploadForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const file = fileInput.files[0];
        if (!file) {
            showError('Veuillez sélectionner un fichier CSV');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('n_days', document.getElementById('nDays').value);

        // Afficher le loader
        submitBtn.disabled = true;
        loader.style.display = 'inline';
        submitBtn.querySelector('.btn-text').textContent = 'Traitement en cours...';
        
        // Masquer les erreurs précédentes
        errorMessage.style.display = 'none';
        resultsSection.style.display = 'none';

        try {
            const response = await fetch('/upload', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Une erreur est survenue');
            }

            // Afficher les résultats
            displayResults(data);

        } catch (error) {
            showError(error.message);
        } finally {
            // Réinitialiser le bouton
            submitBtn.disabled = false;
            loader.style.display = 'none';
            submitBtn.querySelector('.btn-text').textContent = 'Analyser et Prédire';
        }
    });

    // Fonction pour afficher les erreurs
    function showError(message) {
        errorMessage.textContent = '❌ ' + message;
        errorMessage.style.display = 'block';
        resultsSection.style.display = 'none';
    }

    // Fonction pour afficher les résultats
    function displayResults(data) {
        // Afficher les métriques
        document.getElementById('r2Score').textContent = data.metrics.r2_score;
        document.getElementById('mae').textContent = data.metrics.mae;
        document.getElementById('rmse').textContent = data.metrics.rmse;
        document.getElementById('coefficient').textContent = data.metrics.coefficient;

        // Afficher le graphique
        const chartImage = document.getElementById('chartImage');
        chartImage.src = 'data:image/png;base64,' + data.chart;

        // Afficher les prédictions
        const predictionsBody = document.getElementById('predictionsBody');
        predictionsBody.innerHTML = '';
        data.predictions.forEach(pred => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${formatDate(pred.date)}</td>
                <td>${formatNumber(pred.predicted_sales)}</td>
            `;
            predictionsBody.appendChild(row);
        });

        // Afficher les données historiques
        const historicalBody = document.getElementById('historicalBody');
        historicalBody.innerHTML = '';
        data.historical_data.forEach(hist => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${formatDate(hist.date)}</td>
                <td>${formatNumber(hist.sales)}</td>
            `;
            historicalBody.appendChild(row);
        });

        // Afficher la section des résultats
        resultsSection.style.display = 'block';
        
        // Scroll vers les résultats
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Fonction pour formater les dates
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    }

    // Fonction pour formater les nombres
    function formatNumber(num) {
        return new Intl.NumberFormat('fr-FR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(num);
    }

    // Gérer l'export CSV
    exportBtn.addEventListener('click', function() {
        window.location.href = '/export';
    });
});
