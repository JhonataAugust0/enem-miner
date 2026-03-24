class EnemClassifier:
    """
    Classe responsável por classificar questões do ENEM com base
    em suas numerações e em heurísticas de texto.
    """

    @staticmethod
    def get_text_from_content(content_list):
        text = ""
        for item in content_list:
            if item.get("type") == "text":
                text += " " + item.get("content", "")
        return text.lower()

    @classmethod
    def classify_question(cls, q):
        n = q.get("number", 0)
        text = cls.get_text_from_content(q.get("content", []))
        
        area = "Desconhecida"
        disciplina = "Geral"
        assunto = "Diversos"
        
        if 1 <= n <= 45:
            area = "Linguagens, Códigos e suas Tecnologias"
            if 1 <= n <= 5:
                if "read" in text or "what" in text or "which" in text or "the " in text or " of " in text:
                    disciplina, assunto = "Inglês", "Interpretação de Texto em Inglês"
                else:
                    disciplina, assunto = "Espanhol", "Interpretação de Texto em Espanhol"
            else:
                if "arte" in text or "quadro" in text or "pintura" in text or "escultura" in text or "música" in text:
                    disciplina, assunto = "Artes", "História da Arte"
                elif "esporte" in text or "físico" in text or "corpo" in text or "músculo" in text or "saúde" in text:
                    disciplina, assunto = "Educação Física", "Práticas Corporais"
                elif "poema" in text or "poesia" in text or "verso" in text or "romance" in text or "liter" in text or "autor" in text or "personagem" in text:
                    disciplina, assunto = "Literatura", "Interpretação Literária"
                else:
                    disciplina = "Português"
                    if "oração" in text or "sujeito" in text or "verbo" in text or "sintaxe" in text or "subordinada" in text or "coordenada" in text:
                        assunto = "Orações Coordenadas e Subordinadas"
                    elif "texto" in text or "leitura" in text or "compreensão" in text or "inferência" in text:
                        assunto = "Interpretação de Texto"
                    else:
                        assunto = "Classe de Palavras"
                        
        elif 46 <= n <= 90:
            area = "Ciências Humanas e suas Tecnologias"
            if "filosof" in text or "kant" in text or "sócrates" in text or "platão" in text or "aristóteles" in text or "ética" in text or "moral" in text:
                disciplina, assunto = "Filosofia", "Ética e Filosofia Política"
            elif "sociolog" in text or "marx" in text or "weber" in text or "durkheim" in text or "sociedade" in text or "cultura" in text or "desigualdade" in text or "gênero" in text or "trabalho" in text:
                disciplina, assunto = "Sociologia", "Dinâmicas Sociais"
            elif "século" in text or "república" in text or "império" in text or "revolução" in text or "guerra" in text or "política" in text or "escravidão" in text or "brasil colônia" in text:
                disciplina = "História"
                assunto = "História do Brasil" if "brasil" in text else "História Geral"
            else:
                disciplina = "Geografia"
                if "clima" in text or "relevo" in text or "vegetação" in text or "tectônica" in text or "bacia" in text:
                    assunto = "Geografia Física"
                elif "população" in text or "demografia" in text or "cidade" in text or "urbana" in text or "migração" in text:
                    assunto = "Geografia Humana"
                elif "economia" in text or "indústria" in text or "agricultura" in text or "agrário" in text or "globalização" in text:
                    assunto = "Geografia Econômica e Agrária"
                else:
                    assunto = "Geopolítica"
                    
        elif 91 <= n <= 135:
            area = "Ciências da Natureza e suas Tecnologias"
            if "velocidade" in text or "aceleração" in text or "força" in text or "elétrica" in text or "magnétic" in text or "onda" in text or "calor" in text or "energia" in text or "óptica" in text or "luz" in text or "resistor" in text or "tensão" in text:
                disciplina = "Física"
                if "elétrica" in text or "resistor" in text or "corrente" in text or "tensão" in text:
                    assunto = "Eletrodinâmica"
                elif "velocidade" in text or "força" in text or "aceleração" in text or "cinemática" in text:
                    assunto = "Mecânica"
                elif "calor" in text or "temperatura" in text or "termodinâmica" in text:
                    assunto = "Termologia"
                elif "onda" in text or "luz" in text or "óptica" in text:
                    assunto = "Ondulatória e Óptica"
                else:
                    assunto = "Física Clássica"
            elif "célula" in text or "dna" in text or "espécie" in text or "evolução" in text or "gene" in text or "ecologia" in text or "animal" in text or "planta" in text or "vírus" in text or "bactéria" in text or "doença" in text or "sangue" in text or "órgão" in text or "metabolismo" in text or "proteína" in text:
                disciplina = "Biologia"
                if "ecologia" in text or "ambiente" in text or "poluição" in text or "cadeia" in text:
                    assunto = "Ecologia"
                elif "gene" in text or "dna" in text or "hereditariedade" in text or "evolução" in text:
                    assunto = "Genética e Evolução"
                elif "célula" in text or "proteína" in text or "metabolismo" in text or "enzima" in text:
                    assunto = "Citologia"
                elif "doença" in text or "vírus" in text or "imune" in text or "vacina" in text or "sangue" in text:
                    assunto = "Fisiologia Humana e Saúde"
                else:
                    assunto = "Reinos da Natureza"
            else:
                disciplina = "Química"
                if "carbono" in text or "orgânic" in text or "álcool" in text or "amina" in text or "hidrocarboneto" in text:
                    assunto = "Química Orgânica"
                elif "reação" in text or "mol" in text or "massa molar" in text or "estequiometria" in text:
                    assunto = "Físico-Química"
                elif "ácido" in text or "base" in text or "ph" in text or "solução" in text:
                    assunto = "Química Inorgânica"
                elif "eletroquímica" in text or "eletrólise" in text or "pilha" in text:
                    assunto = "Eletroquímica"
                else:
                    assunto = "Química Geral"
                    
        elif 136 <= n <= 180:
            area = "Matemática e suas Tecnologias"
            disciplina = "Matemática"
            if "probabilidade" in text or "chance" in text or "sorteio" in text:
                assunto = "Probabilidade"
            elif "matriz" in text or "determinante" in text or "linha e coluna" in text:
                assunto = "Matrizes e Determinantes"
            elif "geometria" in text or "área" in text or "volume" in text or "triângulo" in text or "círculo" in text or "esfera" in text or "cilindro" in text or "cone" in text:
                if "volume" in text or "esfera" in text or "cilindro" in text or "cone" in text:
                    assunto = "Geometria Espacial"
                else:
                    assunto = "Geometria Plana"
            elif "função" in text or "gráfico" in text or "crescimento" in text or "exponencial" in text:
                assunto = "Funções e Gráficos"
            elif "porcentagem" in text or "juros" in text or "desconto" in text or "lucro" in text or "financeira" in text:
                assunto = "Matemática Financeira"
            elif "estatística" in text or "média" in text or "mediana" in text or "moda" in text or "desvio padrão" in text:
                assunto = "Estatística"
            elif "análise combinatória" in text or "arranjo" in text or "combinação" in text or "fatorial" in text or "possibilidades" in text:
                assunto = "Análise Combinatória"
            else:
                assunto = "Aritmética e Álgebra Básica"

        return area, disciplina, assunto

    @classmethod
    def apply_classification(cls, questions_list):
        """Aplica classificação diretamente na lista de questões passadas."""
        for q in questions_list:
            area, disciplina, assunto = cls.classify_question(q)
            q["area"] = area
            q["disciplina"] = disciplina
            q["assunto"] = assunto
        return questions_list
