import { useState, useEffect, useRef, useCallback } from "react";
import { 
  Search, Award, MapPin, Calendar, Target, UserPlus, 
  MessageCircle, Medal, BrainCircuit, BookOpen, Flame, 
  FileText, ArrowRight, CheckCircle2, Camera, Trash2, Loader2,
  ArrowLeft, X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SafeAvatar } from "./SafeAvatar";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useUserPreferences } from "@/context/UserPreferencesContext";
import { useEssays } from "@/context/EssaysContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Profile = {
  id: string;
  name: string | null;
  avatar_url: string | null;
  course?: string | null;
  college?: string | null;
  age?: number | null;
  state?: string | null;
};

type ExtendedProfile = Profile & {
  email?: string | null;
  course: string | null;
  college: string | null;
  age: number | null;
  gender?: string | null;
  state: string | null;
};

export function StudentProfile({ 
  onOpen, 
  goTo,
  onStartChat,
  targetProfile,
  onBackToMyProfile,
}: { 
  onOpen: (essay: any) => void;
  goTo: (section: string) => void;
  onStartChat: (profile: any) => void;
  targetProfile?: any | null;
  onBackToMyProfile?: () => void;
}) {
  const { preferences, updateAvatar } = useUserPreferences();
  const { user } = useAuth();
  const { resolvedTheme } = useTheme();
  const isIosTheme = resolvedTheme === "ios";
  const { stats: essayStats } = useEssays();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Profile[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [viewingProfile, setViewingProfile] = useState<ExtendedProfile | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const searchSeqRef = useRef(0);
  const followPendingRef = useRef(false);

  // Carrega meu próprio perfil
  const loadMyProfile = useCallback(async () => {
    if (!user) return;
    setViewingProfile({
      id: user.id,
      name: preferences?.full_name || (user.user_metadata?.['name'] as string | undefined) || user.email?.split('@')[0] || "Estudante",
      avatar_url: preferences?.avatar_url || (user.user_metadata?.['avatar_url'] as string | undefined) || null,
      email: user.email || null,
      course: preferences?.course || "Curso Desejado",
      college: preferences?.college || "Universidade",
      age: preferences?.age || null,
      gender: preferences?.gender || (user.user_metadata?.['gender'] as string | undefined) || null,
      state: preferences?.state || "SP"
    });
    
    try {
      const { count } = await supabase
        .from('follows')
        .select('*', { count: 'exact', head: true })
        .eq('following_id', user.id);
      setFollowersCount(count || 0);
    } catch {
      // ignore
    }
  }, [user, preferences]);

  // Carrega perfil de outro estudante
  const loadTargetStudent = useCallback(async (target: any) => {
    if (!target) return;
    if (user && target.id === user.id) {
      loadMyProfile();
      return;
    }

    setViewingProfile({
      id: target.id,
      name: target.name || target.full_name || "Estudante",
      avatar_url: target.avatar || target.avatar_url || null,
      email: target.email || null,
      course: target.course || "Não informado",
      college: target.college || "Não informado",
      age: target.age || null,
      gender: target.gender || null,
      state: target.state || "Não informado"
    });

    try {
      const [profileRes, countRes, followRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", target.id).maybeSingle(),
        supabase.from('follows').select('*', { count: 'exact', head: true }).eq('following_id', target.id),
        user
          ? supabase
              .from('follows')
              .select('id')
              .eq('follower_id', user.id)
              .eq('following_id', target.id)
              .maybeSingle()
          : Promise.resolve({ data: null }),
      ]);

      const dbProfile = profileRes.data;
      if (dbProfile) {
        setViewingProfile({
          id: dbProfile.id,
          name: dbProfile.full_name || target.name || "Estudante",
          avatar_url: dbProfile.avatar_url || target.avatar || null,
          email: null,
          course: dbProfile.course || "Vestibulando",
          college: dbProfile.college || "Universidade",
          age: dbProfile.age || null,
          gender: null,
          state: dbProfile.state || "SP"
        });
      }

      setFollowersCount(countRes.count || 0);
      if (user) {
        setIsFollowing(!!followRes.data);
      }
    } catch {
      // ignore
    }
  }, [user, loadMyProfile]);

  useEffect(() => {
    if (targetProfile) {
      loadTargetStudent(targetProfile);
    } else {
      loadMyProfile();
    }
  }, [targetProfile, loadTargetStudent, loadMyProfile]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Por favor, selecione um arquivo de imagem (JPEG, PNG ou WEBP).');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('A imagem deve ter no máximo 10MB.');
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSize = 400;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
          updateAvatar(dataUrl);
          setViewingProfile(prev => prev ? { ...prev, avatar_url: dataUrl } : null);
        }
        setIsUploading(false);
      };
      img.onerror = () => {
        toast.error('Não foi possível processar a imagem selecionada.');
        setIsUploading(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    updateAvatar('');
    setViewingProfile(prev => prev ? { ...prev, avatar_url: null } : null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Fecha o dropdown ao clicar fora ou pressionar Escape
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Função para buscar alunos no banco
  const handleSearch = useCallback(async (queryOverride?: string) => {
    const term = (queryOverride ?? searchQuery).trim();
    const seq = ++searchSeqRef.current;

    if (!term) {
      setSearchResults([]);
      setIsSearching(false);
      setSearchOpen(false);
      return;
    }

    setIsSearching(true);
    setSearchOpen(true);

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, name:full_name, avatar_url, course, college, age, state')
        .ilike('full_name', `%${term}%`)
        .limit(6);

      if (seq !== searchSeqRef.current) return;
      if (error) console.error("Search error:", error);
      setSearchResults(data || []);
    } finally {
      if (seq === searchSeqRef.current) {
        setIsSearching(false);
      }
    }
  }, [searchQuery]);

  // Busca inteligente em tempo real com debounce rápido
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      searchSeqRef.current += 1;
      setSearchResults([]);
      setIsSearching(false);
      setSearchOpen(false);
      return;
    }
    const timer = window.setTimeout(() => {
      void handleSearch(trimmed);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [searchQuery, handleSearch]);

  // Carrega o perfil selecionado da busca
  const loadProfile = async (profile: Profile) => {
    setViewingProfile({
      id: profile.id,
      name: profile.name || "Estudante",
      avatar_url: profile.avatar_url || null,
      course: profile.course || "Não informado",
      college: profile.college || "Não informado",
      age: profile.age || null,
      state: profile.state || "Não informado"
    });
    setSearchResults([]);
    setSearchQuery("");
    setSearchOpen(false);

    try {
      const [countRes, followRes] = await Promise.all([
        supabase
          .from('follows')
          .select('*', { count: 'exact', head: true })
          .eq('following_id', profile.id),
        user && profile.id !== user.id
          ? supabase
              .from('follows')
              .select('id')
              .eq('follower_id', user.id)
              .eq('following_id', profile.id)
              .maybeSingle()
          : Promise.resolve({ data: null }),
      ]);

      setFollowersCount(countRes.count || 0);
      if (user && profile.id !== user.id) {
        setIsFollowing(!!followRes.data);
      } else {
        setIsFollowing(false);
      }
    } catch {
      // ignore
    }
  };

  const toggleFollow = async () => {
    if (!user || !viewingProfile || viewingProfile.id === user.id) return;
    if (followPendingRef.current) return;

    const wasFollowing = isFollowing;
    followPendingRef.current = true;

    // Atualização otimista instantânea (zero delay no botão)
    setIsFollowing(!wasFollowing);
    setFollowersCount(prev => Math.max(0, prev + (wasFollowing ? -1 : 1)));

    try {
      const { error } = wasFollowing
        ? await supabase
            .from('follows')
            .delete()
            .eq('follower_id', user.id)
            .eq('following_id', viewingProfile.id)
        : await supabase
            .from('follows')
            .insert({
              follower_id: user.id,
              following_id: viewingProfile.id
            });

      if (error) {
        setIsFollowing(wasFollowing);
        setFollowersCount(prev => Math.max(0, prev + (wasFollowing ? 1 : -1)));
        toast.error("Não foi possível atualizar. Tente novamente.");
      }
    } catch {
      setIsFollowing(wasFollowing);
      setFollowersCount(prev => Math.max(0, prev + (wasFollowing ? 1 : -1)));
      toast.error("Não foi possível atualizar. Tente novamente.");
    } finally {
      followPendingRef.current = false;
    }
  };

  // Redações recentes (nenhuma ainda)
  const recentEssays: any[] = [];

  if (!viewingProfile) return null;

  const isOwnProfile = user?.id === viewingProfile.id;
  const name = viewingProfile.name || "Estudante";
  const showDropdown = searchOpen && searchQuery.trim().length > 0;

  return (
    <>
      {!isOwnProfile && (
        <div className="mb-4 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onBackToMyProfile?.();
              void loadMyProfile();
            }}
            className="gap-2 text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <ArrowLeft className="size-4" />
            <span>Voltar ao meu perfil</span>
          </Button>
          <span className="text-xs text-muted-foreground font-medium">Visualizando perfil da comunidade</span>
        </div>
      )}

      <div ref={searchBoxRef} className="mb-8 relative z-20">
        <div className="flex items-center gap-3 sm:gap-4 rounded-xl border border-border bg-card p-2 shadow-sm">
          <div className="flex flex-1 items-center gap-2 px-2 sm:px-3 text-muted-foreground min-w-0">
            {isSearching ? (
              <Loader2 className="size-4 sm:size-5 shrink-0 animate-spin text-primary" />
            ) : (
              <Search className="size-4 sm:size-5 shrink-0" />
            )}
            <input 
              type="text" 
              value={searchQuery}
              onFocus={() => {
                if (searchQuery.trim()) setSearchOpen(true);
              }}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  void handleSearch();
                }
              }}
              placeholder="Buscar estudantes por nome..." 
              className="w-full bg-transparent p-1.5 sm:p-2 text-sm text-foreground outline-none placeholder:text-muted-foreground min-w-0" 
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchResults([]);
                  setSearchOpen(false);
                }}
                aria-label="Limpar busca"
                className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <Button type="button" onClick={() => void handleSearch()} className="rounded-lg shrink-0 px-3 sm:px-4">Buscar</Button>
        </div>
        
        {/* Dropdown de resultados (sempre acima do cartão do perfil) */}
        {showDropdown && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover text-popover-foreground border border-border rounded-xl shadow-xl shadow-black/15 p-1.5 max-h-72 overflow-y-auto z-30">
            {searchResults.length > 0 ? (
              searchResults.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => void loadProfile(p)}
                  className="flex w-full items-center gap-3 p-2.5 text-left hover:bg-accent rounded-lg cursor-pointer"
                >
                  <SafeAvatar
                    src={p.avatar_url}
                    name={p.name}
                    fallbackText={p.name ? p.name.substring(0, 2).toUpperCase() : "US"}
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary font-bold overflow-hidden"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-sm text-foreground truncate">{p.name || "Estudante"}</p>
                    {(p.course || p.state) && (
                      <p className="text-xs text-muted-foreground truncate">
                        {[p.course, p.state].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                </button>
              ))
            ) : isSearching ? (
              <div className="flex items-center justify-center gap-2 py-4 text-xs text-muted-foreground">
                <Loader2 className="size-3.5 animate-spin" />
                <span>Buscando perfis...</span>
              </div>
            ) : (
              <div className="py-4 text-center text-xs text-muted-foreground">
                Nenhum estudante encontrado para “{searchQuery.trim()}”.
              </div>
            )}
          </div>
        )}
      </div>

      <div
        className={`dashboard-hero-banner animate-card-rise relative z-0 mb-8 overflow-hidden rounded-3xl border p-6 md:p-9 text-white ${
          isIosTheme
            ? "border-white/50 shadow-[0_24px_52px_-20px_rgba(0,82,180,0.42)] backdrop-blur-2xl"
            : "border-white/10 bg-gradient-to-br from-[#18181b] via-[#111113] to-[#09090b] shadow-lg shadow-black/20"
        }`}
        style={
          isIosTheme
            ? {
                backgroundColor: "#0071e3",
                backgroundImage:
                  "radial-gradient(110% 130% at 92% 6%, rgba(164, 214, 255, 0.44) 0%, transparent 52%), radial-gradient(85% 120% at 8% 96%, rgba(152, 146, 255, 0.38) 0%, transparent 56%), linear-gradient(135deg, rgba(0, 113, 227, 0.92) 0%, rgba(32, 122, 244, 0.86) 46%, rgba(88, 86, 214, 0.90) 100%)",
              }
            : undefined
        }
      >
        <div className="pointer-events-none absolute inset-0 editorial-dots opacity-45" />
        <div
          className="animate-hero-float pointer-events-none absolute -top-20 -right-16 size-64 rounded-full opacity-25 blur-3xl"
          style={{
            background: isIosTheme
              ? "radial-gradient(circle, rgba(255,255,255,0.68) 0%, transparent 70%)"
              : "radial-gradient(circle, #e4e4e7 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center md:items-end">
          {/* Avatar com ação de troca de foto */}
          <div className="relative group shrink-0">
            <div 
              onClick={() => isOwnProfile && !isUploading && fileInputRef.current?.click()}
              className={`relative grid size-28 sm:size-32 place-items-center rounded-full bg-white text-primary text-3xl sm:text-4xl font-heading font-extrabold border-4 border-white/25 shadow-lg overflow-hidden transition-all ${
                isOwnProfile ? 'cursor-pointer hover:ring-4 hover:ring-white/40' : ''
              }`}
              title={isOwnProfile ? "Clique para mudar a foto de perfil" : undefined}
            >
              {isUploading ? (
                <div className="flex flex-col items-center justify-center gap-1 text-primary">
                  <Loader2 className="size-8 animate-spin" />
                  <span className="text-[10px] font-bold">Salvando...</span>
                </div>
              ) : (
                <SafeAvatar
                  src={viewingProfile.avatar_url}
                  name={name}
                  fallbackText={name.substring(0, 2).toUpperCase()}
                  className="w-full h-full grid place-items-center overflow-hidden"
                />
              )}

              {isOwnProfile && !isUploading && (
                <div className="absolute inset-0 bg-black/45 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="size-6 mb-1" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">Alterar</span>
                </div>
              )}
            </div>

            {isOwnProfile && (
              <>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageChange}
                  accept="image/png, image/jpeg, image/jpg, image/webp"
                  className="hidden" 
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-1 right-1 size-9 rounded-full bg-white text-zinc-950 shadow-md hover:bg-zinc-100 border-2 border-white flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                  title="Mudar foto de perfil"
                  aria-label="Mudar foto de perfil"
                  disabled={isUploading}
                >
                  <Camera className="size-4" />
                </button>
              </>
            )}
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <h2 className="font-heading text-2xl font-extrabold md:text-3xl capitalize text-white tracking-tight">{name}</h2>
              {isOwnProfile && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="text-xs bg-white/15 hover:bg-white/25 text-white px-3 py-1 rounded-full font-medium inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Camera className="size-3.5" />
                    {viewingProfile.avatar_url ? "Mudar foto" : "Adicionar foto"}
                  </button>
                  {viewingProfile.avatar_url && (
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      disabled={isUploading}
                      className="text-xs text-white/75 hover:text-white underline flex items-center gap-1 transition-colors"
                      title="Remover foto de perfil"
                    >
                      <Trash2 className="size-3" /> Remover
                    </button>
                  )}
                </div>
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm text-white/85 font-medium">
              <span className="flex items-center gap-1.5"><MapPin className="size-3.5 text-white/75" /> {viewingProfile.state}, Brasil</span>
              {viewingProfile.age && <span className="flex items-center gap-1.5"><Calendar className="size-3.5 text-white/75" /> {viewingProfile.age} anos</span>}
              {viewingProfile.gender && <span className="flex items-center gap-1 bg-white/15 px-2.5 py-0.5 rounded-full text-xs font-semibold text-white">{viewingProfile.gender}</span>}
              <span className="flex items-center gap-1.5"><Target className="size-3.5 text-white/75" /> {viewingProfile.course} ({viewingProfile.college})</span>
              <span className="tabular-nums flex items-center gap-1.5 bg-white/15 px-3 py-0.5 rounded-full text-xs text-white"><UserPlus className="size-3.5" /> {followersCount} seguidores</span>
            </div>
            
            {!isOwnProfile && (
              <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Button 
                  size="sm" 
                  variant={isFollowing ? "outline" : "secondary"}
                  onClick={toggleFollow}
                  className={`rounded-xl font-semibold ${isFollowing ? 'border-white/30 bg-transparent text-white hover:bg-white/15' : 'bg-white text-zinc-950 hover:bg-zinc-100'}`}
                >
                  {isFollowing ? <CheckCircle2 className="mr-2 size-4" /> : <UserPlus className="mr-2 size-4" />} 
                  {isFollowing ? "Seguindo" : "Seguir"}
                </Button>
                <Button size="sm" variant="outline" onClick={() => onStartChat(viewingProfile)} className="rounded-xl border-white/30 bg-white/15 text-white hover:bg-white/25"><MessageCircle className="mr-2 size-4" /> Mensagem</Button>
              </div>
            )}
          </div>
          <div className="mt-4 md:mt-0 px-5 py-3.5 rounded-2xl bg-card border border-white/15 text-foreground text-center min-w-[120px] shadow-md">
            <p className="text-[11px] font-semibold text-muted-foreground">Média Atual</p>
            <p className="font-heading text-3xl font-extrabold tabular-nums text-primary mt-0.5">
              {isOwnProfile ? (essayStats.totalCompleted > 0 ? essayStats.averageScore : "—") : "900+"}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-10">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Medal className="size-5 text-primary" /> Conquistas</h3>
        <div className="bg-muted/50 rounded-xl p-8 border border-dashed border-border text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Award className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-foreground font-semibold text-lg">Em breve!</h3>
          <p className="text-muted-foreground text-sm max-w-sm mt-1">
            Nenhuma conquista desbloqueada ainda. Continue praticando para ganhar emblemas!
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><FileText className="size-5 text-primary" /> Portfólio de Redações</h3>
        {recentEssays.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {recentEssays.map((essay) => (
              <article key={essay.title} className="group relative rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">{essay.date}</span>
                  <span className="text-xl font-black text-primary">{essay.score} pts</span>
                </div>
                <h4 className="text-lg font-bold leading-snug group-hover:text-primary mb-2">{essay.title}</h4>
                <p className="line-clamp-3 text-sm leading-6 text-muted-foreground mb-6">{essay.intro}</p>
                <Button onClick={() => onOpen(essay)} variant="secondary" className="w-full rounded-xl">
                  Ler redação completa <ArrowRight className="ml-2 size-4" />
                </Button>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-muted/50 rounded-xl p-8 border border-dashed border-border text-center flex flex-col items-center justify-center">
            <p className="text-muted-foreground text-sm">Nenhuma redação publicada ainda.</p>
          </div>
        )}
      </div>
    </>
  );
}
