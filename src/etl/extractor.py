import os
import sys
import subprocess
import tempfile
import glob
import json

class EnemExtractor:
    """
    Classe responsável por invocar a biblioteca 'enem' na linha
    de comando para extrair dados brutos (JSON) dos PDFs da prova e do gabarito.
    """
    
    def __init__(self, python_executable=sys.executable):
        self.python_executable = python_executable

    def extract_day(self, prova_path: str, gabarito_path: str) -> dict:
        """
        Extrai o json e as imagens para um folder temp e retorna 
        os dados JSON lidos junto com a referência ao diretorio temp.
        """
        temp_dir = tempfile.mkdtemp()
        
        cmd = [
            self.python_executable, "-m", "enem", 
            "-f", prova_path, 
            "-g", gabarito_path, 
            "-o", temp_dir
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True)
        if result.returncode != 0:
            raise RuntimeError(f"Falha ao extrair PDF:\n{result.stderr}")
            
        # O modulo enem cria sub-pastas como `output_prova_enem_...`
        output_jsons = glob.glob(os.path.join(temp_dir, "**", "output.json"), recursive=True)
        if not output_jsons:
            raise FileNotFoundError(f"output.json não foi gerado no diretório temporário: {temp_dir}")
            
        output_json_path = output_jsons[0]
        
        with open(output_json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
        return {
            "data": data,
            "json_path": output_json_path,
            "temp_dir": temp_dir
        }
