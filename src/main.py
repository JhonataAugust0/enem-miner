import os
import glob
import json
import sys

# Ensure the 'src' directory is in the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from etl.classifier import EnemExtractor
from etl.merger import EnemMerger
from etl.classifier import EnemClassifier

def process_year(year_dir):
    year = os.path.basename(year_dir)
    print(f"\n========================================\nProcessando edição: {year}\n========================================")
    
    extractor = EnemExtractor()
    day_results = []
    
    for day_folder in ['dia_1', 'dia_2']:
        day_dir = os.path.join(year_dir, day_folder)
        if not os.path.exists(day_dir):
            print(f"  [AVISO] Pasta não encontrada: {day_folder}")
            continue
            
        provas = glob.glob(os.path.join(day_dir, "prova*.pdf"))
        gabaritos = glob.glob(os.path.join(day_dir, "gabarito*.pdf"))
        
        if not provas or not gabaritos:
            print(f"  [AVISO] PDF ausente em {day_dir}")
            continue
            
        print(f"  Extraindo {day_folder}...")
        try:
            day_data = extractor.extract_day(provas[0], gabaritos[0])
            day_results.append(day_data)
        except Exception as e:
            print(f"  [ERRO] {e}")
            
    if not day_results:
        print(f"[AVISO] Nenhuma questão extraída para o ano {year}.")
        return

    root_img_dir = os.path.join(os.getcwd(), "img", year)
    d1 = day_results[0] if len(day_results) > 0 else None
    d2 = day_results[1] if len(day_results) > 1 else None
    
    merged_questions = EnemMerger.process_and_merge(d1, d2, year, root_img_dir)
    
    if merged_questions:
        print(f"  -> {len(merged_questions)} questões unificadas. Classificando assuntos...")
        EnemClassifier.apply_classification(merged_questions)
        
        final_data = {"questoes": merged_questions}
        output_file = os.path.join(os.getcwd(), f"enem_{year}_data.json")
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(final_data, f, ensure_ascii=False, indent=2)
            
        print(f"[SUCESSO] Base de dados unificada de {year} salva em: {output_file}")

def main():
    root_dir = os.getcwd()
    pdf_base = os.path.join(root_dir, "pdf")
    
    if not os.path.exists(pdf_base):
        print("Pasta de PDFs não encontrada.")
        print("Certifique-se de estar rodando o script na raiz do projeto (onde fica 'pdf/').")
        return
        
    print("Iniciando Pipeline de ETL do ENEM...")
    for item in sorted(os.listdir(pdf_base)):
        year_dir = os.path.join(pdf_base, item)
        if os.path.isdir(year_dir) and item.isdigit():
            process_year(year_dir)

if __name__ == "__main__":
    main()
