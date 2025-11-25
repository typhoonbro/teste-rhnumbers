import pandas as pd
import re
import json


def generate_csv_stats(file_path: str):
    """
    Lê um arquivo CSV de funcionários usando pandas, calcula estatísticas
    e retorna um resumo.

    Args:
        file_path (str): O caminho para o arquivo employees.csv.

    Returns:
        Um dicionário contendo o total de funcionários, a média salarial
        e os dados do funcionário com o maior salário.
    """
    try:
        # Lê o CSV 
        df = pd.read_csv(file_path)

        df['salary'] = pd.to_numeric(df['salary'], errors='coerce')

        # Remove linhas onde possivelmente o salário é NaN ou inválido
        df.dropna(subset=['salary'], inplace=True)

        if df.empty:
            return {
                "total": 0,
                "average_salary": 0,
                "highest_salary": {},
            }

        # Calculo
        total_employees = len(df)
        average_salary = df['salary'].mean()
        highest_salary_row = df.loc[df['salary'].idxmax()]
        highest_salary_employee = highest_salary_row.to_dict()

        return {
            "total": total_employees,
            "average_salary": round(average_salary, 2),
            "highest_salary": highest_salary_employee,
        }

    except FileNotFoundError:
        print(f"Erro: O arquivo {file_path} não foi encontrado.")
        return {}
    except Exception as e:
        print(f"Ocorreu um erro inesperado ao processar o arquivo: {e}")
        return {}


def extract_emails(text: str):
    """
    Extrai todos os endereços de e-mail de uma string de texto usando regex.

    Args:
        text (str): O texto do qual os e-mails serão extraídos.

    Returns:
        Uma lista de strings, onde cada string é um e-mail válido encontrado.
    """

    email_regex = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    return re.findall(email_regex, text)


if __name__ == "__main__":
    # Para testar, crie um arquivo 'employees.csv' na mesma pasta com o conteúdo:
    # name,email,salary
    # Lucas,lucas@email.com,5000.50
    stats = generate_csv_stats('employees.csv')
    if stats:
        print("--- Estatísticas do CSV ---")
        # Identação
        print(json.dumps(stats, indent=2, ensure_ascii=False))
        print("-" * 20)


    sample_text = "Para suporte, envie um email para suporte@exemplo.com.br ou para o dev principal em joao.silva-123@meu-dominio.dev. E-mails inválidos como abc@.com não devem aparecer."
    found_emails = extract_emails(sample_text)
    print("\n--- E-mails Extraídos ---")
    print(found_emails)
    print("-" * 20)

