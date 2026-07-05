/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent, DragEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import {
  X,
  Plus,
  Edit2,
  Trash2,
  Globe,
  Settings,
  RefreshCw,
  Eye,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Lock,
  Upload,
  Image,
  LogOut
} from 'lucide-react';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onUpdateProjects: (updated: Project[]) => void;
  onResetProjects: () => void;
}

const PRESET_IMAGES = [
  { label: 'Creative Agency (Padrão 1)', url: '/src/assets/images/project_design_dashboard_1782587753269.jpg' },
  { label: 'CineStream (Padrão 2)', url: '/src/assets/images/project_cinematic_web_1782587765410.jpg' },
  { label: 'SaaS Suite (Padrão 3)', url: '/src/assets/images/project_corporate_web_1782587779307.jpg' },
  { label: 'Anexar imagem do meu dispositivo (Upload)', url: 'upload' },
  { label: 'Inserir link de imagem customizada (URL)', url: 'custom' }
];

export default function AdminPortal({
  isOpen,
  onClose,
  projects,
  onUpdateProjects,
  onResetProjects
}: AdminPortalProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageType, setImageType] = useState(PRESET_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [uploadedImageBase64, setUploadedImageBase64] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [tags, setTags] = useState('');
  const [techStack, setTechStack] = useState('');
  const [mockPath, setMockPath] = useState('');
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  
  // Project Stats
  const [stat1Label, setStat1Label] = useState('Conversão');
  const [stat1Value, setStat1Value] = useState('+45%');
  const [stat2Label, setStat2Label] = useState('Lighthouse');
  const [stat2Value, setStat2Value] = useState('98/100');
  const [stat3Label, setStat3Label] = useState('Velocidade');
  const [stat3Value, setStat3Value] = useState('0.4s');

  const [notification, setNotification] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showNotification = (text: string, type: 'success' | 'error' = 'success') => {
    setNotification({ text, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    // Simple passcode "admin" as requested for easy, frictionless testing
    if (passwordInput.trim().toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      setPasswordError(false);
      showNotification('Acesso concedido ao Painel Administrativo!');
    } else {
      setPasswordError(true);
    }
  };

  const handleOpenNewForm = () => {
    setEditingProject(null);
    setTitle('');
    setSubtitle('Web Application');
    setDescription('');
    setLongDescription('');
    setImageUrl(PRESET_IMAGES[0].url);
    setImageType(PRESET_IMAGES[0].url);
    setCustomImageUrl('');
    setUploadedImageBase64('');
    setTags('React, TypeScript, Tailwind');
    setTechStack('React 19, TypeScript, Tailwind CSS, Vite');
    setMockPath('');
    setGithubUrl('https://github.com');
    setLiveUrl('https://github.com');
    setIsSlugManuallyEdited(false);
    
    setStat1Label('Performance');
    setStat1Value('99%');
    setStat2Label('SEO');
    setStat2Value('100');
    setStat3Label('FCP');
    setStat3Value('0.3s');

    setIsFormOpen(true);
  };

  const handleOpenEditForm = (proj: Project) => {
    setEditingProject(proj);
    setTitle(proj.title);
    setSubtitle(proj.subtitle);
    setDescription(proj.description);
    setLongDescription(proj.longDescription);
    setIsSlugManuallyEdited(true);
    
    // Check if image matches presets
    const matchedPreset = PRESET_IMAGES.find(p => p.url === proj.imageUrl);
    if (matchedPreset) {
      setImageType(proj.imageUrl);
      setImageUrl(proj.imageUrl);
      setCustomImageUrl('');
      setUploadedImageBase64('');
    } else if (proj.imageUrl.startsWith('data:')) {
      setImageType('upload');
      setUploadedImageBase64(proj.imageUrl);
      setImageUrl(proj.imageUrl);
      setCustomImageUrl('');
    } else {
      setImageType('custom');
      setCustomImageUrl(proj.imageUrl);
      setImageUrl(proj.imageUrl);
      setUploadedImageBase64('');
    }

    setTags(proj.tags.join(', '));
    setTechStack(proj.techStack.join(', '));
    setMockPath(proj.id.replace('project-', ''));
    setGithubUrl(proj.githubUrl || '');
    setLiveUrl(proj.liveUrl || '');

    if (proj.stats && proj.stats.length >= 3) {
      setStat1Label(proj.stats[0].label);
      setStat1Value(proj.stats[0].value);
      setStat2Label(proj.stats[1].label);
      setStat2Value(proj.stats[1].value);
      setStat3Label(proj.stats[2].label);
      setStat3Value(proj.stats[2].value);
    }

    setIsFormOpen(true);
  };

  const handleImageTypeChange = (val: string) => {
    setImageType(val);
    if (val === 'custom') {
      setImageUrl(customImageUrl || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80');
    } else if (val === 'upload') {
      setImageUrl(uploadedImageBase64 || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80');
    } else {
      setImageUrl(val);
    }
  };

  const handleCustomUrlChange = (val: string) => {
    setCustomImageUrl(val);
    if (imageType === 'custom') {
      setImageUrl(val);
    }
  };

  const handleFileChange = (file: File) => {
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      showNotification('Por favor, selecione apenas arquivos de imagem.', 'error');
      return;
    }

    if (file.size > 2 * 1024 * 1024) { // 2MB warning
      showNotification('Aviso: Imagens grandes podem demorar mais para carregar. Recomendado menos de 2MB.', 'error');
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const base64String = event.target.result as string;
        setUploadedImageBase64(base64String);
        setImageUrl(base64String);
        showNotification('Imagem anexada com sucesso!');
      }
    };
    reader.onerror = () => {
      showNotification('Falha ao ler o arquivo de imagem.', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDeleteClick = (proj: Project) => {
    setProjectToDelete(proj);
  };

  const executeDeleteProject = () => {
    if (projectToDelete) {
      const filtered = projects.filter(p => p.id !== projectToDelete.id);
      onUpdateProjects(filtered);
      setProjectToDelete(null);
      showNotification('Projeto excluído com sucesso!');
    }
  };

  const handleSaveProject = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      showNotification('Por favor, preencha o Título e a Descrição Curta.', 'error');
      return;
    }

    const finalImage = imageType === 'custom' 
      ? customImageUrl 
      : (imageType === 'upload' ? uploadedImageBase64 : imageType);
      
    if (!finalImage) {
      if (imageType === 'upload') {
        showNotification('Por favor, anexe uma imagem do seu dispositivo.', 'error');
      } else {
        showNotification('Por favor, defina uma URL de imagem válida.', 'error');
      }
      return;
    }

    const processedTags = tags.split(',').map(t => t.trim()).filter(Boolean);
    const processedTech = techStack.split(',').map(t => t.trim()).filter(Boolean);
    const finalId = editingProject ? editingProject.id : `project-${mockPath.toLowerCase().replace(/[^a-z0-9]/g, '-') || Date.now()}`;

    const newProject: Project = {
      id: finalId,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Web Application',
      description: description.trim(),
      longDescription: longDescription.trim() || description.trim(),
      imageUrl: finalImage,
      tags: processedTags,
      techStack: processedTech,
      liveUrl: liveUrl.trim() || 'https://github.com',
      githubUrl: githubUrl.trim() || 'https://github.com',
      stats: [
        { label: stat1Label.trim() || 'Conversão', value: stat1Value.trim() || '100%' },
        { label: stat2Label.trim() || 'SEO', value: stat2Value.trim() || '100' },
        { label: stat3Label.trim() || 'Velocidade', value: stat3Value.trim() || '0.5s' }
      ]
    };

    let updatedList: Project[];
    if (editingProject) {
      updatedList = projects.map(p => p.id === editingProject.id ? newProject : p);
      showNotification('Projeto atualizado com sucesso!');
    } else {
      // Avoid duplicate IDs
      if (projects.some(p => p.id === finalId)) {
        showNotification('Um projeto com esse caminho de mockup já existe! Modifique o campo "Caminho do Mockup".', 'error');
        return;
      }
      updatedList = [...projects, newProject];
      showNotification('Novo projeto adicionado com sucesso!');
    }

    onUpdateProjects(updatedList);
    setIsFormOpen(false);
    setEditingProject(null);
  };

  if (!isOpen) return null;

  return (
    <div id="admin-portal-wrapper" className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/90 backdrop-blur-md overflow-y-auto p-4 md:p-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-xl shadow-xl flex items-center space-x-2 text-sm font-semibold tracking-wide border ${
              notification.type === 'success'
                ? 'bg-neutral-900 border-orange-500/30 text-orange-400'
                : 'bg-neutral-900 border-red-500/30 text-red-400'
            }`}
          >
            {notification.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
            <span>{notification.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-5xl bg-neutral-900 border border-neutral-800 rounded-3xl shadow-2xl shadow-black/80 max-h-[92vh] flex flex-col overflow-hidden text-white"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-800/80 bg-neutral-900/60 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-800">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
            </div>
            <div>
              <h2 className="text-lg font-bold font-sans tracking-tight">Painel de Administração</h2>
              <p className="text-xs text-neutral-500 font-mono">marlon.dev/admin-console</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {isAuthenticated && (
              <button
                onClick={() => {
                  setIsAuthenticated(false);
                  setPasswordInput('');
                  showNotification('Sessão encerrada com sucesso!');
                }}
                className="flex items-center space-x-1.5 px-3.5 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 hover:border-red-500/30 rounded-xl text-xs font-semibold cursor-pointer transition-all"
                title="Sair do painel administrativo (Logout)"
              >
                <LogOut size={13} />
                <span>Sair / Logout</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="text-neutral-400 hover:text-white p-1.5 hover:bg-neutral-800 rounded-full transition-colors cursor-pointer"
              aria-label="Fechar Painel"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8">
          {!isAuthenticated ? (
            /* Auth screen */
            <div className="max-w-md mx-auto py-16 text-center flex flex-col items-center">
              <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-full mb-6">
                <Lock size={32} className="text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Acesso Restrito</h3>
              <p className="text-neutral-400 text-sm mb-6 max-w-sm">
                Digite a senha administrativa para acessar as ferramentas de criação, edição e exclusão de projetos.
              </p>
              
              <form onSubmit={handleLogin} className="w-full space-y-4">
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Digite a senha administrativa"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className={`w-full bg-neutral-950 border ${
                      passwordError ? 'border-red-500/50 focus:border-red-500' : 'border-neutral-800 focus:border-orange-500'
                    } rounded-xl px-4 py-3.5 text-sm outline-none text-center font-mono tracking-wider transition-all`}
                    required
                  />
                  {passwordError && (
                    <p className="text-red-400 text-xs mt-1.5 font-sans font-medium flex items-center justify-center gap-1">
                      <AlertCircle size={12} />
                      Senha incorreta. Tente novamente!
                    </p>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-colors cursor-pointer text-sm"
                >
                  Entrar no Painel
                </button>
              </form>
            </div>
          ) : isFormOpen ? (
            /* Create / Edit Form screen */
            <form onSubmit={handleSaveProject} className="space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Settings size={18} className="text-orange-500" />
                  {editingProject ? 'Editar Projeto' : 'Adicionar Novo Projeto'}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="text-xs bg-neutral-800 hover:bg-neutral-750 px-3 py-1.5 rounded-lg transition-colors font-semibold"
                >
                  Voltar para Lista
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Inputs (Left side) */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Título do Projeto</label>
                      <input
                        type="text"
                        placeholder="Ex: Creative Agency Portal"
                        value={title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setTitle(val);
                          if (!editingProject && !isSlugManuallyEdited) {
                            const slug = val
                              .toLowerCase()
                              .normalize('NFD')
                              .replace(/[\u0300-\u036f]/g, '')
                              .replace(/[^a-z0-9\s-]/g, '')
                              .replace(/\s+/g, '-')
                              .replace(/-+/g, '-')
                              .trim();
                            setMockPath(slug);
                          }
                        }}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Subtítulo</label>
                      <input
                        type="text"
                        placeholder="Ex: Cinematic Web Application"
                        value={subtitle}
                        onChange={(e) => setSubtitle(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                        <span>Caminho do Mockup</span>
                        <Globe size={12} className="text-orange-500" />
                      </label>
                      <div className="flex items-center bg-neutral-950 border border-neutral-800 focus-within:border-orange-500 rounded-xl overflow-hidden pr-3 transition-colors">
                        <span className="text-xs text-neutral-600 font-mono pl-4 select-none">marlon.dev/</span>
                        <input
                          type="text"
                          placeholder="minha-agencia"
                          value={mockPath}
                          onChange={(e) => {
                            setMockPath(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''));
                            setIsSlugManuallyEdited(true);
                          }}
                          className="w-full bg-transparent border-0 px-2 py-3 text-sm outline-none font-mono"
                          required
                          disabled={!!editingProject}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Imagem do Navegador (Interior)</label>
                      <select
                        value={imageType}
                        onChange={(e) => handleImageTypeChange(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                      >
                        {PRESET_IMAGES.map((p) => (
                          <option key={p.url} value={p.url}>{p.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {imageType === 'custom' && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">URL de Imagem customizada</label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/... ou link direto da imagem"
                        value={customImageUrl}
                        onChange={(e) => handleCustomUrlChange(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none font-mono transition-colors"
                        required={imageType === 'custom'}
                      />
                    </div>
                  )}

                  {imageType === 'upload' && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Anexar Imagem do Dispositivo</label>
                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-xl p-5 text-center transition-all ${
                          dragActive
                            ? 'border-orange-500 bg-orange-500/5'
                            : uploadedImageBase64
                            ? 'border-neutral-700 bg-neutral-900/40'
                            : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700'
                        }`}
                      >
                        {uploadedImageBase64 ? (
                          <div className="flex flex-col items-center space-y-3">
                            <div className="relative w-32 h-20 rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900">
                              <img
                                src={uploadedImageBase64}
                                alt="Prévio do upload"
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="text-xs text-neutral-400 flex flex-col items-center gap-1">
                              <span className="font-semibold text-emerald-400 flex items-center gap-1">
                                <CheckCircle size={12} /> Imagem anexada com sucesso!
                              </span>
                              <span className="text-[10px] text-neutral-500 font-mono">
                                Salva em armazenamento local
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setUploadedImageBase64('');
                                setImageUrl('');
                              }}
                              className="text-xs text-red-400 hover:text-red-300 font-medium underline cursor-pointer"
                            >
                              Remover e escolher outra
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center space-y-2.5 py-2">
                            <div className="p-3 bg-neutral-900/80 rounded-full border border-neutral-800 text-neutral-400 transition-colors">
                              <Upload size={18} className="text-neutral-400" />
                            </div>
                            <div className="space-y-1">
                              <p className="text-xs font-medium text-neutral-300">
                                Arraste e solte sua imagem aqui
                              </p>
                              <p className="text-[11px] text-neutral-500">
                                ou clique para buscar no seu dispositivo
                              </p>
                            </div>
                            <label className="inline-block">
                              <span className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold py-1.5 px-3.5 rounded-lg cursor-pointer transition-colors border border-neutral-700">
                                Selecionar Arquivo
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleFileChange(e.target.files[0]);
                                  }
                                }}
                                className="hidden"
                              />
                            </label>
                            <p className="text-[9px] text-neutral-600 font-mono">
                              PNG, JPG, JPEG ou GIF (Máx. 2MB recomendado)
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Descrição Curta (Grid)</label>
                    <input
                      type="text"
                      placeholder="Uma breve introdução do projeto que aparece no card principal..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                      maxLength={140}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Descrição Detalhada (Modal)</label>
                    <textarea
                      placeholder="Histórico do desenvolvimento, desafios de engenharia e como este projeto ajudou o cliente..."
                      rows={3}
                      value={longDescription}
                      onChange={(e) => setLongDescription(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors"
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Tags Rápidas (Separadas por vírgula)</label>
                      <input
                        type="text"
                        placeholder="React, Tailwind, Motion"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none font-mono transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Stack Técnica Completa (Modal)</label>
                      <input
                        type="text"
                        placeholder="React 19, TypeScript, Tailwind v4, D3.js"
                        value={techStack}
                        onChange={(e) => setTechStack(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none font-mono transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Código do GitHub (Repositório)</label>
                      <input
                        type="url"
                        placeholder="https://github.com/usuario/repositorio"
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none font-mono transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Visitar Projeto (URL de Deploy/Live)</label>
                      <input
                        type="url"
                        placeholder="https://meu-projeto.com"
                        value={liveUrl}
                        onChange={(e) => setLiveUrl(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 focus:border-orange-500 rounded-xl px-4 py-3 text-sm outline-none font-mono transition-colors"
                      />
                    </div>
                  </div>

                  {/* Impact Stats Inputs */}
                  <div className="space-y-2 border-t border-neutral-850 pt-4">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-wider block">Métricas de Sucesso (Exibidas na Aba de Resultados)</span>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <input
                          type="text"
                          placeholder="Métrica 1 (ex: Conversão)"
                          value={stat1Label}
                          onChange={(e) => setStat1Label(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-orange-500 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Valor 1 (ex: +45%)"
                          value={stat1Value}
                          onChange={(e) => setStat1Value(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-orange-500 rounded-lg px-2.5 py-1.5 text-xs text-orange-500 font-bold outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <input
                          type="text"
                          placeholder="Métrica 2 (ex: Lighthouse)"
                          value={stat2Label}
                          onChange={(e) => setStat2Label(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-orange-500 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Valor 2 (ex: 98/100)"
                          value={stat2Value}
                          onChange={(e) => setStat2Value(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-orange-500 rounded-lg px-2.5 py-1.5 text-xs text-orange-500 font-bold outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <input
                          type="text"
                          placeholder="Métrica 3 (ex: Velocidade)"
                          value={stat3Label}
                          onChange={(e) => setStat3Label(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-orange-500 rounded-lg px-2.5 py-1.5 text-xs text-neutral-300 outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Valor 3 (ex: 0.4s)"
                          value={stat3Value}
                          onChange={(e) => setStat3Value(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-orange-500 rounded-lg px-2.5 py-1.5 text-xs text-orange-500 font-bold outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Realtime Live Browser Mockup Preview (Right side) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="sticky top-0 space-y-2">
                    <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Eye size={13} className="text-orange-500" />
                      Visualização em Tempo Real (Navegador)
                    </span>

                    {/* Realistic Browser Frame - requested in mockup */}
                    <div className="rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800 shadow-xl shadow-black/40">
                      {/* Browser Header */}
                      <div className="flex items-center justify-between px-3.5 py-2.5 bg-neutral-900 border-b border-neutral-800/80">
                        <div className="flex items-center space-x-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
                        </div>
                        <div className="bg-neutral-950 border border-neutral-850 rounded-md px-3 py-0.5 text-[10px] text-neutral-500 font-mono w-40 text-center truncate">
                          marlon.dev/{mockPath || 'seu-projeto'}
                        </div>
                        <div className="w-10"></div>
                      </div>

                      {/* Screen Content - displaying edited image interior */}
                      <div className="aspect-video bg-neutral-900 relative overflow-hidden flex items-center justify-center">
                        {imageUrl ? (
                          <img
                            src={imageUrl}
                            alt="Visualização do Projeto"
                            className="w-full h-full object-cover transition-all"
                            onError={(e) => {
                              // Fallback image in case of typo or broken custom URL
                              e.currentTarget.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80';
                            }}
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="text-center p-4">
                            <span className="text-xs text-neutral-600 font-mono">Sem imagem definida</span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-neutral-950/20"></div>
                      </div>
                    </div>

                    {/* Meta info block */}
                    <div className="bg-neutral-950/40 border border-neutral-800/60 p-4 rounded-xl space-y-2 text-xs text-neutral-300">
                      <p><strong className="text-orange-400">Título:</strong> {title || 'Sem título'}</p>
                      <p><strong className="text-orange-400">Subtítulo:</strong> {subtitle}</p>
                      <p className="line-clamp-2"><strong className="text-orange-400">Desc:</strong> {description || 'Sem descrição definida ainda'}</p>
                      <p className="font-mono text-[10px] text-neutral-500">
                        Tags: {tags ? tags.split(',').map(t => `#${t.trim()}`).join(' ') : 'Nenhuma tag'}
                      </p>
                      {githubUrl && <p className="font-mono text-[10px] text-neutral-400 truncate"><strong className="text-orange-400">GitHub:</strong> {githubUrl}</p>}
                      {liveUrl && <p className="font-mono text-[10px] text-neutral-400 truncate"><strong className="text-orange-400">Deploy:</strong> {liveUrl}</p>}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3 pt-3">
                      <button
                        type="button"
                        onClick={() => setIsFormOpen(false)}
                        className="flex-1 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 font-semibold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-2.5 rounded-xl text-xs shadow-md shadow-orange-500/10 transition-colors cursor-pointer"
                      >
                        Salvar Projeto
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          ) : (
            /* Projects listing table & database tools */
            <div className="space-y-6">
              {/* Top controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
                <div>
                  <h3 className="text-lg font-bold">Gerenciamento de Portfólio</h3>
                  <p className="text-xs text-neutral-500">Adicione, edite ou remova projetos exibidos na seção Portfólio.</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsResetConfirmOpen(true)}
                    className="flex items-center space-x-1.5 bg-neutral-950 border border-neutral-800 hover:border-orange-500/30 text-neutral-400 hover:text-white px-3 py-2 rounded-xl text-xs transition-all cursor-pointer"
                    title="Restaurar projetos padrão originais"
                  >
                    <RefreshCw size={14} className="animate-spin-slow" />
                    <span>Restaurar Originais</span>
                  </button>
                  <button
                    onClick={handleOpenNewForm}
                    className="flex items-center space-x-1.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-orange-500/15 transition-all cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Novo Projeto</span>
                  </button>
                </div>
              </div>

              {/* Grid List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="bg-neutral-950/60 border border-neutral-850 rounded-2xl p-4 flex items-center space-x-4 hover:border-neutral-800 transition-all duration-300 shadow-md"
                  >
                    {/* Small image preview */}
                    <div className="w-20 h-14 rounded-lg overflow-hidden bg-neutral-900 border border-neutral-800 flex-shrink-0">
                      <img
                        src={proj.imageUrl}
                        alt={proj.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80';
                        }}
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Information column */}
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wider">{proj.subtitle}</span>
                      <h4 className="text-sm font-bold text-white truncate">{proj.title}</h4>
                      <p className="text-[11px] text-neutral-500 font-mono truncate">marlon.dev/{proj.id.replace('project-', '')}</p>
                    </div>

                    {/* Edit/Delete Controls */}
                    <div className="flex items-center space-x-1 flex-shrink-0">
                      <button
                        onClick={() => handleOpenEditForm(proj)}
                        className="p-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-orange-500 border border-neutral-800 rounded-lg transition-colors cursor-pointer"
                        title="Editar este projeto"
                      >
                        <Edit2 size={13} />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(proj)}
                        className="p-2 bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-red-500 border border-neutral-800 rounded-lg transition-colors cursor-pointer"
                        title="Excluir este projeto"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}

                {projects.length === 0 && (
                  <div className="col-span-2 text-center py-10 bg-neutral-950/40 rounded-2xl border border-dashed border-neutral-800/80">
                    <p className="text-neutral-500 text-sm">Nenhum projeto adicionado no portfólio.</p>
                    <button
                      onClick={handleOpenNewForm}
                      className="mt-3 text-xs text-orange-500 hover:text-orange-400 font-bold underline cursor-pointer"
                    >
                      Adicionar o primeiro projeto agora
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer block */}
        <div className="px-6 py-4 border-t border-neutral-800/80 bg-neutral-950/60 backdrop-blur-md flex items-center justify-between text-[11px] text-neutral-500 font-mono">
          <span>Sistema Integrado de Persistência Local (localStorage)</span>
          <span className="flex items-center gap-1.5 text-neutral-400">
            <Sparkles size={11} className="text-orange-500 animate-pulse" />
            Marlon Almeida Studio
          </span>
        </div>
      </motion.div>

      {/* Excluir Projeto Confirm Modal */}
      <AnimatePresence>
        {projectToDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl text-left"
            >
              <div className="flex items-center space-x-3 text-red-400 mb-4">
                <div className="p-2 bg-red-500/10 rounded-lg">
                  <Trash2 size={20} />
                </div>
                <h4 className="text-lg font-bold font-sans">Confirmar Exclusão</h4>
              </div>
              <p className="text-sm text-neutral-300 mb-5 leading-relaxed font-sans">
                Tem certeza de que deseja excluir o projeto <strong className="text-white">"{projectToDelete.title}"</strong>? Esta ação é permanente e todos os dados associados serão removidos.
              </p>
              <div className="flex space-x-3 justify-end">
                <button
                  type="button"
                  onClick={() => setProjectToDelete(null)}
                  className="px-4 py-2.5 bg-neutral-850 hover:bg-neutral-800 text-neutral-300 font-semibold rounded-xl text-xs cursor-pointer transition-colors border border-neutral-800"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={executeDeleteProject}
                  className="px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs cursor-pointer transition-colors shadow-lg shadow-red-600/10"
                >
                  Sim, Excluir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Restaurar Originais Confirm Modal */}
      <AnimatePresence>
        {isResetConfirmOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/80 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl text-left"
            >
              <div className="flex items-center space-x-3 text-orange-400 mb-4">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <RefreshCw size={20} />
                </div>
                <h4 className="text-lg font-bold font-sans">Restaurar Projetos Padrão</h4>
              </div>
              <p className="text-sm text-neutral-300 mb-5 leading-relaxed font-sans">
                Deseja realmente restaurar os projetos originais? Todos os seus projetos adicionados, editados ou removidos serão substituídos pela lista padrão do portfólio.
              </p>
              <div className="flex space-x-3 justify-end">
                <button
                  type="button"
                  onClick={() => setIsResetConfirmOpen(false)}
                  className="px-4 py-2.5 bg-neutral-850 hover:bg-neutral-800 text-neutral-300 font-semibold rounded-xl text-xs cursor-pointer transition-colors border border-neutral-800"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProjects();
                    setIsResetConfirmOpen(false);
                    showNotification('Projetos padrão restaurados com sucesso!');
                  }}
                  className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl text-xs cursor-pointer transition-colors shadow-lg shadow-orange-500/10"
                >
                  Restaurar Padrão
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
