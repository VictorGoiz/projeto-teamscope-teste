from flask import Blueprint
from controllers.planilhaExcelController import (
    importar_colaboradores,
    importar_setores,
    importar_cargos
)

planilha_excel_bp = Blueprint(
    "planilha_excel",
    __name__,
    url_prefix="/planilha"
)

planilha_excel_bp.route(
    "/colaboradores",
    methods=["POST"]
)(importar_colaboradores)

planilha_excel_bp.route(
    "/setores",
    methods=["POST"]
)(importar_setores)

planilha_excel_bp.route(
    "/cargos",
    methods=["POST"]
)(importar_cargos)
