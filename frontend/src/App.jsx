import React, { useState, useEffect, useRef } from 'react';
import { 
  Box, 
  Container, 
  Paper, 
  TextField, 
  IconButton, 
  Typography, 
  Avatar, 
  List, 
  ListItem, 
  Divider,
  CircularProgress,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Drawer,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  Grid,
  Button
} from '@mui/material';
import { 
  Send, 
  Bot, 
  User, 
  ShieldCheck, 
  Globe, 
  Mail, 
  ChevronRight,
  Database,
  Workflow,
  Search,
  MessageSquare,
  Zap,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';

const DRAWER_WIDTH = 280;

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00ccff', light: '#33d6ff', dark: '#008fb3' },
    secondary: { main: '#7c4dff' },
    background: { default: '#010811', paper: '#0a192f' },
  },
  shape: { borderRadius: 12 },
  typography: { 
    fontFamily: '"Outfit", sans-serif',
    h4: { fontWeight: 900, letterSpacing: '-1.5px' },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          boxShadow: '0 4px 14px 0 rgba(0,204,255,0.1)',
        }
      }
    }
  }
});

// Standalone Components
const TierLabel = ({ label, top, left, right }) => (
  <Typography 
    variant="overline" 
    sx={{ position: 'absolute', top, left, right, color: 'rgba(255,255,255,0.2)', fontWeight: 900, fontSize: '0.8rem', letterSpacing: 6 }}
  >
    {label}
  </Typography>
);

const MicroNode = ({ active, title, val, color }) => (
  <Paper sx={{ 
    p: 2, width: 220, borderRadius: 3, 
    border: active ? `2px solid ${color}` : '1px solid rgba(255,255,255,0.03)',
    bgcolor: active ? `${color}10` : 'rgba(255,255,255,0.01)',
    boxShadow: active ? `0 0 25px ${color}20` : 'none',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    backdropFilter: 'blur(5px)'
  }}>
    <Typography variant="caption" sx={{ fontWeight: 900, display: 'block', color: active ? color : 'text.secondary', letterSpacing: 1 }}>{title}</Typography>
    <Typography variant="body2" sx={{ fontWeight: 700, mt: 0.5, color: active ? '#fff' : 'rgba(255,255,255,0.5)' }}>{val}</Typography>
  </Paper>
);

const StatBox = ({ label, val }) => (
  <Grid item xs={3}>
     <Paper sx={{ p: 3, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', borderRadius: 5 }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 800, letterSpacing: 2 }}>{label}</Typography>
        <Typography variant="body1" fontWeight={900} sx={{ mt: 1, color: '#00ccff' }}>{val}</Typography>
     </Paper>
  </Grid>
);

const ArchitectureView = () => {
  const [activeStep, setActiveStep] = useState(-1);
  const [simulating, setSimulating] = useState(false);

  const startSimulation = () => {
    setSimulating(true);
    let i = 0;
    const interval = setInterval(() => {
      setActiveStep(i);
      i++;
      if (i > 8) {
        clearInterval(interval);
        setSimulating(false);
        setActiveStep(-1);
      }
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ height: '100%', padding: '40px', overflowY: 'auto' }}>
       <Container maxWidth="xl">
          <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
             <Box>
                <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5, letterSpacing: -2 }}>NEURAL DEEP-DIVE</Typography>
                <Typography variant="subtitle2" sx={{ color: '#00ccff', fontWeight: 800, letterSpacing: 4 }}>ELITE FULL-STACK PIPELINE v5.0</Typography>
             </Box>
             <Button 
               variant="contained" 
               onClick={startSimulation} 
               disabled={simulating}
               sx={{ background: 'linear-gradient(135deg, #00ccff 0%, #7c4dff 100%)', px: 4, py: 1.5, borderRadius: 2, fontWeight: 900, boxShadow: '0 0 30px rgba(0, 204, 255, 0.4)' }}
             >
                EXECUTE FULL-FLOW SIMULATION
             </Button>
          </Box>

          <Box sx={{ position: 'relative', height: 750, bgcolor: 'rgba(0,0,0,0.4)', borderRadius: 10, p: 6, border: '1px solid rgba(255,255,255,0.03)' }}>
             <TierLabel label="I. SENSORY INPUT" top={30} left={60} />
             <Box sx={{ position: 'absolute', left: 60, top: 100, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <MicroNode active={activeStep === 0} title="User Query" val="Natural Language" color="#fff" />
                <MicroNode active={activeStep === 1} title="Tokenization" val="BPE Byte-Pair" color="#00ccff" />
                <MicroNode active={activeStep === 2} title="Sanitization" val="Input Guardrails" color="#7c4dff" />
             </Box>

             <TierLabel label="II. SEMANTIC BRIDGE" top={30} left="35%" />
             <Box sx={{ position: 'absolute', left: '33%', top: 180, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <MicroNode active={activeStep === 3} title="Embedding" val="MiniLM-384D Vector" color="#00ccff" />
                <MicroNode active={activeStep === 4} title="Chroma Query" val="k-NN Semantic Match" color="#7c4dff" />
             </Box>

             <TierLabel label="III. KNOWLEDGE INDEX" bottom={250} right="38%" />
             <Box sx={{ position: 'absolute', right: '35%', bottom: 100, display: 'flex', gap: 3 }}>
                <MicroNode active={activeStep === 4} title="Vector Space" val="ChromaDB Persistent" color="#ff9100" />
                <MicroNode active={activeStep === 4} title="Ctx Retrieval" val="Top-K Contextual" color="#ff9100" />
             </Box>

             <TierLabel label="IV. NEURAL SYNTHESIS" top={30} right={60} />
             <Box sx={{ position: 'absolute', right: 60, top: 120, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <MicroNode active={activeStep === 5} title="Prompt Inject" val="Augmented Context" color="#7c4dff" />
                <MicroNode active={activeStep === 6} title="Grok LLM" val="Llama 3.3 70B" color="#00ccff" />
                <MicroNode active={activeStep === 7} title="Stream Result" val="Final Reconstruction" color="#fff" />
             </Box>

             <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
                <defs>
                   <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                      <path d="M 0 0 L 8 4 L 0 8 z" fill="rgba(255,255,255,0.15)" />
                   </marker>
                </defs>
                
                {/* Stage 1 Internal Flow */}
                <path d="M 150 170 L 150 200" stroke="rgba(255,255,255,0.05)" fill="none" markerEnd="url(#arrow)" />
                <path d="M 150 280 L 150 310" stroke="rgba(255,255,255,0.05)" fill="none" markerEnd="url(#arrow)" />

                {/* Bridge 1 -> 2 */}
                <path d="M 280 340 C 350 340, 350 210, 430 210" stroke="rgba(0, 204, 255, 0.1)" fill="none" strokeWidth="2" markerEnd="url(#arrow)" />

                {/* Stage 2 Internal Flow */}
                <path d="M 540 250 L 540 280" stroke="rgba(255,255,255,0.05)" fill="none" markerEnd="url(#arrow)" />

                {/* Stage 2 -> 3 Loop */}
                <path d="M 540 370 L 540 470" stroke="rgba(255, 145, 0, 0.2)" fill="none" strokeDasharray="4 4" markerEnd="url(#arrow)" />
                <path d="M 680 510 C 750 510, 750 150, 950 150" stroke="rgba(124, 77, 255, 0.2)" fill="none" strokeWidth="2" markerEnd="url(#arrow)" />

                {/* Stage 3 Internal Flow */}
                <path d="M 610 510 L 650 510" stroke="rgba(255,255,255,0.05)" fill="none" markerEnd="url(#arrow)" />

                {/* Stage 4 Internal Flow */}
                <path d="M 1060 190 L 1060 220" stroke="rgba(255,255,255,0.05)" fill="none" markerEnd="url(#arrow)" />
                <path d="M 1060 300 L 1060 330" stroke="rgba(255,255,255,0.05)" fill="none" markerEnd="url(#arrow)" />
                
                {/* Labels */}
                <text x="320" y="320" fill="rgba(0, 204, 255, 0.4)" fontSize="9" fontWeight="bold">CLEAN TOKENS</text>
                <text x="750" y="300" fill="rgba(124, 77, 255, 0.4)" fontSize="9" fontWeight="bold" transform="rotate(-90 750 300)">CONTEXT PAYLOAD</text>

                {simulating && (
                   <motion.circle 
                     r="5" fill="#00ccff" 
                     animate={{ 
                       cx: [150, 150, 150, 430, 540, 540, 540, 680, 1060, 1060, 1060], 
                       cy: [130, 210, 320, 210, 210, 330, 510, 510, 150, 260, 370] 
                     }} 
                     transition={{ duration: 10, ease: "linear" }} 
                     style={{ filter: 'drop-shadow(0 0 10px #00ccff)' }}
                   />
                )}
             </svg>
          </Box>

          <Paper sx={{ mt: 4, p: 4, borderRadius: 6, bgcolor: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)' }}>
             <Typography variant="h6" sx={{ mb: 3, fontWeight: 900, color: '#00ccff' }}>EXTREME PIPELINE SPECIFICATIONS</Typography>
             <Grid container spacing={4}>
                <Grid item xs={3}><Typography variant="caption" color="primary" sx={{ fontWeight: 900, display: 'block', mb: 1 }}>SENSORY LAYER</Typography><Typography variant="body2" sx={{ opacity: 0.6 }}>Captures raw UTF-8 streams and converts to normalized BPE tokens for the neural transformer bridge.</Typography></Grid>
                <Grid item xs={3}><Typography variant="caption" color="primary" sx={{ fontWeight: 900, display: 'block', mb: 1 }}>SEMANTIC LAYER</Typography><Typography variant="body2" sx={{ opacity: 0.6 }}>Executing high-dimensional cosine similarity across local ChromaDB shards at sub-10ms latency.</Typography></Grid>
                <Grid item xs={3}><Typography variant="caption" color="primary" sx={{ fontWeight: 900, display: 'block', mb: 1 }}>REASONING LAYER</Typography><Typography variant="body2" sx={{ opacity: 0.6 }}>Groq Llama 3.3 70B reconstructing logic gates and procedures using retrieved KB snippets from memory.</Typography></Grid>
                <Grid item xs={3}><Typography variant="caption" color="primary" sx={{ fontWeight: 900, display: 'block', mb: 1 }}>SYNTHESIS LAYER</Typography><Typography variant="body2" sx={{ opacity: 0.6 }}>Final markdown reconstruction and sanitized output streaming directly to the Elite React Interface.</Typography></Grid>
             </Grid>
          </Paper>
       </Container>
    </motion.div>
  );
};

const ModuleAvailableView = ({ title, icon, docs = [], category, setKb }) => {
  const filteredDocs = (docs || []).filter(d => d.category === category);
  const [analysis, setAnalysis] = useState(null);
  const [loadingId, setLoadingId] = useState(null);
  const [genLoading, setGenLoading] = useState(false);

  const generateNew = async () => {
    setGenLoading(true);
    console.log(`Generating documentation for: ${category}`);
    try {
      const { data } = await axios.post('http://localhost:8001/generate', { query: category });
      console.log("Raw AI Response:", data.answer);
      
      // Improved Regex for JSON extraction
      const jsonMatch = data.answer.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const newDoc = JSON.parse(jsonMatch[0]);
        // Force the category to match exactly to ensure it shows up in current view
        newDoc.category = category;
        console.log("Parsed Neural Article:", newDoc);
        setKb(prev => [...prev, newDoc]);
      } else {
        console.warn("No JSON found in AI response");
      }
    } catch (e) {
      console.error("Neural propagation failed:", e);
    } finally {
      setGenLoading(false);
    }
  };

  const getAiPlan = async (title, content) => {
    setLoadingId(title);
    try {
      const { data } = await axios.post('http://localhost:8001/analyze', { query: `${title}: ${content}` });
      setAnalysis({ title, text: data.answer });
    } catch (e) { console.error(e); } finally { setLoadingId(null); }
  };
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ height: '100%', padding: '48px', overflowY: 'auto' }}>
       <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
             <Box sx={{ width: 80, height: 80, borderRadius: 4, background: 'rgba(0, 204, 255, 0.05)', color: '#00ccff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(0, 204, 255, 0.2)' }}>{icon}</Box>
             <Box><Typography variant="h3" fontWeight={900}>{title}</Typography><Typography variant="subtitle1" color="text.secondary">{filteredDocs.length} Articles Synced to Neural Index</Typography></Box>
          </Box>
          <Button variant="contained" onClick={generateNew} disabled={genLoading} startIcon={genLoading ? <CircularProgress size={18} /> : <Zap size={18} />} sx={{ background: 'linear-gradient(135deg, #00ccff 0%, #7c4dff 100%)', px: 4, py: 1.5, borderRadius: 3, fontWeight: 800 }}>{genLoading ? "PROPAGATING..." : "NEURAL DRAFT"}</Button>
       </Box>
       <Grid container spacing={4}>
          {filteredDocs.map((doc, i) => (
             <Grid item xs={12} md={6} key={i}>
                <Paper sx={{ p: 4, borderRadius: 8, height: '100%', display: 'flex', flexDirection: 'column', background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.03)', transition: '0.3s', '&:hover': { transform: 'translateY(-8px)', border: '1px solid rgba(0, 204, 255, 0.3)', bgcolor: 'rgba(0, 204, 255, 0.02)' } }}>
                   <Box sx={{ mb: 2 }}><Chip label={doc.category} size="small" sx={{ bgcolor: 'rgba(0, 204, 255, 0.1)', color: '#00ccff', fontWeight: 800, fontSize: '0.65rem' }} /></Box>
                   <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>{doc.title}</Typography>
                   <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>{doc.content}</Typography>
                   <Box sx={{ mt: 'auto' }}>
                      <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                         {doc.tags && (typeof doc.tags === 'string' ? doc.tags.split(', ') : []).map((tag, idx) => (<Chip key={idx} label={tag} size="small" variant="outlined" sx={{ border: '1px solid rgba(255,255,255,0.05)', color: 'text.secondary', fontWeight: 600 }} />))}
                      </Box>
                      <Button fullWidth variant="outlined" color="primary" onClick={() => getAiPlan(doc.title, doc.content)} disabled={loadingId === doc.title} startIcon={loadingId === doc.title ? <CircularProgress size={16} /> : <Zap size={14} />} sx={{ border: '1px solid rgba(0, 204, 255, 0.3)', fontWeight: 800 }}>BUILD AI EXECUTION PLAN</Button>
                   </Box>
                </Paper>
             </Grid>
          ))}
          {filteredDocs.length === 0 && <Grid item xs={12}><Box sx={{ py: 10, textAlign: 'center', opacity: 0.2 }}><Database size={64} /><Typography variant="h5" sx={{ mt: 2 }}>Zero Articles Detected in this Cluster</Typography><Typography>Use 'NEURAL DRAFT' to synchronize new technical assets.</Typography></Box></Grid>}
       </Grid>
       <AnimatePresence>
          {analysis && (
            <motion.div initial={{ y: 200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 200, opacity: 0 }} style={{ position: 'fixed', bottom: 40, left: DRAWER_WIDTH + 40, right: 40, zIndex: 1000 }}>
               <Paper sx={{ p: 5, borderRadius: 10, border: '1px solid #00ccff', background: 'rgba(1, 8, 17, 0.95)', backdropFilter: 'blur(30px)', boxShadow: '0 -20px 80px rgba(0,0,0,0.9)' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}><Typography variant="h5" fontWeight={900} color="primary" sx={{ display: 'flex', alignItems: 'center', gap: 2 }}><Bot size={28} /> Neural Implementation Orchestrator</Typography><IconButton size="small" onClick={() => setAnalysis(null)} sx={{ color: 'primary.main' }}><ChevronRight style={{ transform: 'rotate(90deg)' }} /></IconButton></Box>
                  <Typography variant="subtitle2" sx={{ mb: 3, opacity: 0.5 }}>TARGET: {analysis.title}</Typography>
                  <Box sx={{ maxHeight: 350, overflowY: 'auto', pr: 2 }} className="markdown-body"><ReactMarkdown>{analysis.text}</ReactMarkdown></Box>
               </Paper>
            </motion.div>
          )}
       </AnimatePresence>
    </motion.div>
  );
};

const MenuLink = ({ active, label, icon, onClick }) => (
  <ListItem disablePadding sx={{ mb: 1 }}>
    <ListItemButton selected={active} onClick={onClick} sx={{ borderRadius: 3, py: 1.5, '&.Mui-selected': { background: 'linear-gradient(90deg, rgba(0, 204, 255, 0.1) 0%, rgba(0, 204, 255, 0) 100%)', borderLeft: '3px solid #00ccff', color: '#00ccff', '&:hover': { background: 'rgba(0, 204, 255, 0.15)' } } }}><ListItemIcon sx={{ minWidth: 44, color: active ? '#00ccff' : 'text.secondary' }}>{icon}</ListItemIcon><ListItemText primary={label} primaryTypographyProps={{ fontSize: '0.95rem', fontWeight: active ? 700 : 400 }} /></ListItemButton>
  </ListItem>
);

const ChatView = ({ messages, input, setInput, handleSend, loading, messagesEndRef }) => (
  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ height: '100%', padding: '32px', overflowY: 'auto' }}>
     <Container maxWidth="lg" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
       <Paper sx={{ flexGrow: 1, mb: 3, p: 4, overflowY: 'auto', borderRadius: 8, background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255,255,255,0.03)' }}>
          {messages.map((msg, i) => (
             <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={i}>
                <Box sx={{ display: 'flex', gap: 2, mb: 3, justifyContent: msg.isBot ? 'flex-start' : 'flex-end' }}>
                   {msg.isBot && <Avatar sx={{ bgcolor: 'rgba(0, 204, 255, 0.1)', color: '#00ccff', border: '1px solid #00ccff', width: 44, height: 44 }}><Bot size={24} /></Avatar>}
                   <Box sx={{ maxWidth: '75%' }}>
                      <Paper sx={{ p: 2.5, borderRadius: msg.isBot ? '0 20px 20px 20px' : '20px 0 20px 20px', background: msg.isBot ? 'rgba(255, 255, 255, 0.03)' : 'linear-gradient(135deg, #00ccff 0%, #008fb3 100%)', color: msg.isBot ? 'white' : 'black' }}><div className="markdown-body"><ReactMarkdown>{msg.text}</ReactMarkdown></div></Paper>
                      {msg.sources && (<Box sx={{ mt: 1.5, display: 'flex', gap: 1, flexWrap: 'wrap' }}>{msg.sources.map((s, idx) => <Chip key={idx} label={s.title} size="small" variant="outlined" sx={{ border: '1px solid rgba(0, 204, 255, 0.2)', fontSize: '0.7rem' }} />)}</Box>)}
                   </Box>
                   {!msg.isBot && <Avatar sx={{ bgcolor: '#7c4dff', color: 'white', width: 44, height: 44 }}><User size={24} /></Avatar>}
                </Box>
             </motion.div>
          ))}
          <div ref={messagesEndRef} />
       </Paper>
       <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <TextField fullWidth placeholder="Instruct the neural engine..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} sx={{ '& .MuiOutlinedInput-root': { borderRadius: 4, height: 64, bgcolor: 'rgba(255,255,255,0.02)' } }} />
          <Button variant="contained" onClick={handleSend} disabled={loading} sx={{ height: 64, px: 4, borderRadius: 4, background: 'linear-gradient(135deg, #00ccff 0%, #7c4dff 100%)' }}>{loading ? <CircularProgress size={24} color="inherit" /> : <Send size={24} />}</Button>
       </Box>
    </Container>
  </motion.div>
);

function App() {
  const [messages, setMessages] = useState([{ text: "### Neural Link Established\nLevel 4 Technical Orchestrator active. How can I optimize your hosting stack today?", isBot: true }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('chat');
  const [kb, setKb] = useState([]);
  const messagesEndRef = useRef(null);
  useEffect(() => { const fetchKb = async () => { try { const { data } = await axios.get('http://localhost:8001/knowledge'); setKb(data || []); } catch (e) { console.error("KB Fetch Failure", e); } }; fetchKb(); }, []);
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  const handleSend = async () => { if (!input.trim()) return; setMessages(prev => [...prev, { text: input, isBot: false }]); setInput(''); setLoading(true); try { const { data } = await axios.post('http://localhost:8001/chat', { query: input }); setMessages(prev => [...prev, { text: data.answer, isBot: true, sources: data.sources }]); } catch (e) { setMessages(prev => [...prev, { text: "**Neural Dropout**: Command failed to propagate to server.", isBot: true }]); } finally { setLoading(false); } };
  return (
    <ThemeProvider theme={darkTheme}><CssBaseline />
      <Box sx={{ display: 'flex', height: '100vh', background: 'radial-gradient(circle at 10% 20%, rgba(1, 8, 17, 1) 0%, rgba(10, 25, 47, 1) 90.2%)' }}>
        <Drawer variant="permanent" sx={{ width: DRAWER_WIDTH, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, bgcolor: 'rgba(1, 8, 17, 0.8)', backdropFilter: 'blur(10px)' } }}>
          <Box sx={{ p: 4, display: 'flex', alignItems: 'center', gap: 2 }}><Box sx={{ width: 40, height: 40, borderRadius: 2, background: 'linear-gradient(135deg, #00ccff 0%, #7c4dff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShieldCheck color="white" size={24} /></Box><Typography variant="h6" fontWeight={900}>HOSTSTREAM</Typography></Box>
          <List sx={{ px: 2 }}><MenuLink active={view === 'chat'} label="Core Assistant" icon={<Bot size={20} />} onClick={() => setView('chat')} /><MenuLink active={view === 'logic'} label="System Topology" icon={<Workflow size={20} />} onClick={() => setView('logic')} /><MenuLink active={view === 'domains'} label="Domain Clusters" icon={<Globe size={20} />} onClick={() => setView('domains')} /><MenuLink active={view === 'email'} label="Email Relays" icon={<Mail size={20} />} onClick={() => setView('email')} /></List>
        </Drawer>
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <AnimatePresence mode="wait">
            {view === 'chat' && <ChatView key="chat" messages={messages} input={input} setInput={setInput} handleSend={handleSend} loading={loading} messagesEndRef={messagesEndRef} />}
            {view === 'logic' && <ArchitectureView key="logic" />}
            {(view === 'domains' || view === 'email') && <ModuleAvailableView key={view} title={view === 'domains' ? 'Domain Cluster Management' : 'High-Performance Email Relays'} category={view === 'domains' ? 'Domain' : 'Email'} icon={view === 'domains' ? <Globe size={52} /> : <Mail size={52} />} docs={kb} setKb={setKb} />}
          </AnimatePresence>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
export default App;
