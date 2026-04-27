from langchain.schema import Document
from .database import get_db_manager
import os

import json

def seed_data():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    kb_path = os.path.join(base_dir, "data", "knowledge_base.json")
    
    if not os.path.exists(kb_path):
        print(f"Error: {kb_path} not found.")
        return

    with open(kb_path, 'r') as f:
        kb_data = json.load(f)

    docs = []
    for item in kb_data:
        docs.append(Document(
            page_content=item["content"],
            metadata={
                "title": item["title"],
                "category": item["category"],
                "source": item["title"],
                "tags": ", ".join(item.get("tags", []))
            }
        ))
    
    db_manager = get_db_manager()
    db_manager.initialize_store(docs)
    print(f"Successfully seeded {len(docs)} documents from knowledge_base.json!")

if __name__ == "__main__":
    seed_data()
