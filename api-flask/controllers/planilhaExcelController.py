import os
import pandas as pd
from flask import request, jsonify
from config.db import get_connection

UPLOADS = "uploads"
COLUNAS = ["nome", "sobrenome", "funcao", "email", "telefone", "metricas"]

def importar_colaboradores():
    file = request.files.get("file")

    if not file:
        return jsonify({"erro": "Arquivo não enviado"}), 400

    df = pd.read_excel(file)

    colunas = ["nome", "sobrenome", "funcao", "email", "telefone", "metricas"]

    if not all(col in df.columns for col in colunas):
        return jsonify({"erro": "Colunas inválidas na planilha"}), 400

    conn = get_connection()
    cursor = conn.cursor()

    sql = """
        INSERT INTO colaborador (nome, sobrenome, funcao, email, telefone, id_empresa)
        VALUES (?, ?, ?, ?, ?, ?)


        INSERT INTO colaboradores
        (nome, sobrenome, funcao, email, telefone, metricas)
        VALUES (%s, %s, %s, %s, %s, %s)
    """

    for _, row in df.iterrows():
        cursor.execute(sql, tuple(row[col] for col in colunas))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"mensagem": "Colaboradores importados com sucesso"})


def importar_setores():
    file = request.files.get("file")

    if not file:
        return jsonify({"erro": "Arquivo não enviado"}), 400

    df = pd.read_excel(file)

    if "nome_setor" not in df.columns:
        return jsonify({"erro": "Coluna 'nome_setor' não encontrada"}), 400

    conn = get_connection()
    cursor = conn.cursor()

    sql = "INSERT INTO setores (nome) VALUES (%s)"

    for _, row in df.iterrows():
        cursor.execute(sql, (row["nome_setor"],))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"mensagem": "Setores importados com sucesso"})


def importar_cargos():
    file = request.files.get("file")

    if not file:
        return jsonify({"erro": "Arquivo não enviado"}), 400

    df = pd.read_excel(file)

    if "nome_cargo" not in df.columns:
        return jsonify({"erro": "Coluna 'nome_cargo' não encontrada"}), 400

    conn = get_connection()
    cursor = conn.cursor()

    sql = "INSERT INTO cargo (nomeCargo, id_empresa) VALUES (%s,%s)"

    for _, row in df.iterrows():
        cursor.execute(sql, (row["nome_cargo"],1))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"mensagem": "Cargos importados com sucesso"})

