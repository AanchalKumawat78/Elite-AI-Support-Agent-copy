from langchain_groq import ChatGroq
from langchain.chains import ConversationalRetrievalChain
from langchain.memory import ConversationBufferWindowMemory
from langchain.prompts import PromptTemplate
from .database import get_db_manager
import os

# Set Groq API Key via Environment Variable
# Recommended: Create a .env file or export GROQ_API_KEY
if "GROQ_API_KEY" not in os.environ:
    # Fallback to local debug if needed, but ideally provided by environment
    os.environ["GROQ_API_KEY"] = os.getenv("GROQ_API_KEY", "")

# Specialized prompt for hosting support
CONDENSE_QUESTION_PROMPT = PromptTemplate.from_template(
    "Given the following conversation and a follow up question, rephrase the follow up question to be a standalone question."
    "\n\nChat History:\n{chat_history}\nFollow Up Input: {question}\nStandalone question:"
)

QA_PROMPT = PromptTemplate.from_template(
    "You are a Senior Technical Support Engineer for a world-class hosting provider. "
    "Use the context below to provide a precise, step-by-step solution. "
    "If the context doesn't contain the answer, politely ask for more details."
    "\n\nContext:\n{context}\n\nQuestion: {question}\n\nTechnical Solution:"
)

class RAGEngine:
    def __init__(self):
        # Upgraded to Llama 3.3 70B (Versatile) as the previous model was decommissioned
        self.llm = ChatGroq(model_name="llama-3.3-70b-versatile", temperature=0.1)
        self.db_manager = get_db_manager()
        # Add conversation memory
        self.memory = ConversationBufferWindowMemory(
            k=5, 
            memory_key="chat_history", 
            return_messages=True, 
            output_key="answer"
        )
        
    def query(self, user_query: str):
        vector_store = self.db_manager.get_vector_store()
        
        chain = ConversationalRetrievalChain.from_llm(
            llm=self.llm,
            retriever=vector_store.as_retriever(search_kwargs={"k": 4}),
            memory=self.memory,
            combine_docs_chain_kwargs={"prompt": QA_PROMPT},
            condense_question_prompt=CONDENSE_QUESTION_PROMPT,
            return_source_documents=True,
            get_chat_history=lambda h : h
        )
        
        result = chain({"question": user_query})
        
        # Extract detailed metadata
        sources_info = []
        for doc in result["source_documents"]:
            sources_info.append({
                "title": doc.metadata.get("title", "Unknown"),
                "category": doc.metadata.get("category", "N/A"),
                "tags": doc.metadata.get("tags", "")
            })
        
        return {
            "answer": result["answer"],
            "sources": sources_info
        }

def get_rag_engine():
    return RAGEngine()
