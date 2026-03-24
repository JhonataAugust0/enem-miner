import os
import shutil

class EnemMerger:
    """
    Classe responsável por mesclar as questões de dias diferentes
    e consolidar as imagens em diretórios padronizados.
    """
    
    @staticmethod
    def update_image_paths(data, year):
        if isinstance(data, dict):
            for k, v in data.items():
                if k == 'content' and isinstance(v, str) and ('img/' in v.replace('\\', '/') or v.lower().endswith(('.png', '.jpg', '.jpeg'))):
                    img_name = os.path.basename(v.replace('\\', '/'))
                    data[k] = f'./img/{year}/{img_name}'
                else:
                    EnemMerger.update_image_paths(v, year)
        elif isinstance(data, list):
            for item in data:
                EnemMerger.update_image_paths(item, year)

    @staticmethod
    def extract_questions_list(raw_data):
        if isinstance(raw_data, dict):
            val = raw_data.get('data', raw_data.get('questoes', []))
            if isinstance(val, list):
                return val
        elif isinstance(raw_data, list):
            return raw_data
        return []

    @classmethod
    def process_and_merge(cls, day1_data, day2_data, year, img_dest_dir):
        """
        Recebe as coleções de extrações, padroniza as imagens e unifica as listas.
        """
        all_questions = []

        for day in [day1_data, day2_data]:
            if not day: continue
            
            q_list = cls.extract_questions_list(day["data"])
            cls.update_image_paths(q_list, year)
            all_questions.extend(q_list)

            temp_json_dir = os.path.dirname(day["json_path"])
            temp_img_dir = os.path.join(temp_json_dir, "img")
            
            if os.path.exists(temp_img_dir):
                os.makedirs(img_dest_dir, exist_ok=True)
                for img_file in os.listdir(temp_img_dir):
                    src = os.path.join(temp_img_dir, img_file)
                    dst = os.path.join(img_dest_dir, img_file)
                    shutil.copy2(src, dst)
                    
            shutil.rmtree(day["temp_dir"], ignore_errors=True)

        return all_questions
