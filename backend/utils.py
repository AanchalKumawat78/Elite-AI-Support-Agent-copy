import json
import os

def load_kb_metadata():
    """Loads the metadata for all documents in the knowledge base."""
    kb_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "knowledge_base.json")
    if os.path.exists(kb_path):
        with open(kb_path, 'r') as f:
            return json.load(f)
    return []

def get_categories():
    """Returns unique categories from the KB."""
    kb = load_kb_metadata()
    return list(set(item["category"] for item in kb))

def find_by_tag(tag: str):
    """Filters KB items by tag."""
    kb = load_kb_metadata()
    return [item for item in kb if tag.lower() in [t.lower() for t in item.get("tags", [])]]
