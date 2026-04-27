import os
from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.schema import Document
from typing import List

class VectorDBManager:
    def __init__(self, persist_directory: str = "./chroma_db"):
        self.persist_directory = persist_directory
        self.embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
        self.vector_store = None
        
    def initialize_store(self, documents: List[Document]):
        """Initialize the vector store with a list of documents."""
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
        splits = text_splitter.split_documents(documents)
        
        self.vector_store = Chroma.from_documents(
            documents=splits,
            embedding=self.embeddings,
            persist_directory=self.persist_directory
        )
        self.vector_store.persist()
        return self.vector_store

    def get_vector_store(self):
        """Load the existing vector store."""
        if not self.vector_store:
            self.vector_store = Chroma(
                persist_directory=self.persist_directory, 
                embedding_function=self.embeddings
            )
        return self.vector_store

    def add_texts(self, texts: List[str], metadatas: List[dict] = None):
        """Add raw texts to the vector store."""
        store = self.get_vector_store()
        store.add_texts(texts=texts, metadatas=metadatas)
        store.persist()

def get_db_manager():
    return VectorDBManager()
