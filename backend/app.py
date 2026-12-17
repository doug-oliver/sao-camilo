import json, re, time
from pathlib import Path
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"
LEADS = Path(__file__).resolve().parent / "contatos.jsonl"
WHATSAPP = "5542991315802"

app = Flask(__name__, static_folder=str(DIST), static_url_path="")
CORS(app)

@app.post("/api/contato")
def contato():
    d = request.get_json(silent=True) or {}
    nome = str(d.get("nome", "")).strip()[:80]
    tel = re.sub(r"\D", "", str(d.get("telefone", "")))
    msg = str(d.get("mensagem", "")).strip()[:500]
    if len(nome) < 2:
        return jsonify(erro="Informe seu nome."), 400
    if not 10 <= len(tel) <= 13:
        return jsonify(erro="Informe um telefone com DDD."), 400
    with LEADS.open("a", encoding="utf-8") as f:
        f.write(json.dumps({"ts": int(time.time()), "nome": nome, "telefone": tel, "mensagem": msg}, ensure_ascii=False) + "\n")
    return jsonify(ok=True, whatsapp=f"https://wa.me/{WHATSAPP}")

@app.get("/", defaults={"path": ""})
@app.get("/<path:path>")
def spa(path):
    f = DIST / path
    return send_from_directory(DIST, path if path and f.is_file() else "index.html")

if __name__ == "__main__":
    app.run(debug=True, port=5000)
