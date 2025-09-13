pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://github.com/akramshariff002/express-app.git', branch: 'main'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Restart Express App') {
            steps {
                // Use pm2 to restart the app
                sh 'pm2 restart express-app || pm2 start index.js --name express-app'
            }
        }
    }

    post {
        success {
            echo 'Express deployment succeeded ✅'
        }
        failure {
            echo 'Express deployment failed ❌'
        }
    }
}
