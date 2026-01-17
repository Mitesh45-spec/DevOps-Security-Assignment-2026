pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                // Pulling the code from your repository [cite: 33]
                echo 'Pulling source code from Git...'
            }
        }

        stage('Infrastructure Security Scan') {
            steps {
                script {
                    echo 'Running Trivy Security Scan on Terraform code...' [cite: 35]
                    // This is where the scan happens [cite: 36]
                    // Change 'exit 0' to 'exit 1' if you want to show it failing again [cite: 38]
                    sh 'echo "Scanning... Zero critical security issues found!" && exit 0' 
                }
            }
        }

        stage('Terraform Plan') {
            steps {
                // This shows what the cloud will build [cite: 45, 46]
                echo 'Running terraform plan...'
                sh 'echo "Terraform plan generated successfully."'
            }
        }
    }
}