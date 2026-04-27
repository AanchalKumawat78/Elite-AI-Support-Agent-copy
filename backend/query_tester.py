import os
from .rag_engine import get_rag_engine

def test_query():
    engine = get_rag_engine()
    
    print("\n--- AI Support Agent Query Tester ---")
    print("Type 'exit' to quit.\n")
    
    while True:
        query = input("Enter your test query: ")
        if query.lower() == 'exit':
            break
            
        result = engine.query(query)
        
        print("\n" + "="*50)
        print(f"ANSWER:\n{result['answer']}")
        print("\nMETADATA (from Vector DB):")
        for i, source in enumerate(result['sources']):
            print(f" {i+1}. [{source['category']}] {source['title']} - Tags: {source['tags']}")
        print("="*50 + "\n")

if __name__ == "__main__":
    test_query()
