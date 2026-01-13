from flask import Flask
from flask_cors import CORS
from routes.planilhaExcelRoute import planilha_excel_bp

def create_app():
    app = Flask(__name__)

    
    CORS(app)

    app.register_blueprint(planilha_excel_bp)

    return app
