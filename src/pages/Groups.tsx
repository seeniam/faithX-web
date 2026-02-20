import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Flame, 
  Plus, 
  Send, 
  Copy, 
  Users, 
  BookOpen, 
  ArrowLeft,
  Loader2,
  Check
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Group {
  id: string;
  name: string;
  description: string | null;
  invite_code: string;
  streak_days: number;
  owner_id: string;
}

interface Member {
  id: string;
  user_id: string;
  profiles: {
    display_name: string | null;
    avatar_url: string | null;
  };
}

interface Message {
  id: string;
  content: string;
  message_type: 'text' | 'verse';
  created_at: string;
  user_id: string;
  profiles?: {
    display_name: string | null;
    avatar_url: string | null;
  };
}

const getStreakColor = (days: number) => {
  if (days >= 300) return 'text-orange-500';
  if (days >= 100) return 'text-amber-500';
  if (days >= 30) return 'text-yellow-500';
  if (days >= 10) return 'text-red-500';
  return 'text-rose-400';
};

const getStreakBgColor = (days: number) => {
  if (days >= 300) return 'bg-orange-500/20';
  if (days >= 100) return 'bg-amber-500/20';
  if (days >= 30) return 'bg-yellow-500/20';
  if (days >= 10) return 'bg-red-500/20';
  return 'bg-rose-400/20';
};

const Groups = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { groupId } = useParams();
  
  const [groups, setGroups] = useState<Group[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isVerse, setIsVerse] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [copied, setCopied] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  // Handle invite code from URL
  useEffect(() => {
    const inviteCode = searchParams.get('invite');
    if (inviteCode && user) {
      joinGroupByCode(inviteCode);
    }
  }, [searchParams, user]);

  useEffect(() => {
    if (user) {
      fetchGroups();
    }
  }, [user]);

  useEffect(() => {
    if (groupId && groups.length > 0) {
      const group = groups.find(g => g.id === groupId);
      if (group) {
        setSelectedGroup(group);
        fetchMembers(groupId);
        fetchMessages(groupId);
      }
    }
  }, [groupId, groups]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Realtime subscription
  useEffect(() => {
    if (!selectedGroup) return;

    const channel = supabase
      .channel('group-messages')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'group_messages',
          filter: `group_id=eq.${selectedGroup.id}`
        },
        async (payload) => {
          const newMsg = payload.new as Message;
          // Fetch profile for the new message
          const { data: profile } = await supabase
            .from('profiles')
            .select('display_name, avatar_url')
            .eq('id', newMsg.user_id)
            .single();
          
          setMessages(prev => [...prev, { ...newMsg, profiles: profile }]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedGroup]);

  const fetchGroups = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('groups')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error && data) {
      setGroups(data);
    }
    setLoading(false);
  };

  const fetchMembers = async (gId: string) => {
    const { data, error } = await supabase
      .from('group_members')
      .select(`
        id,
        user_id,
        profiles (
          display_name,
          avatar_url
        )
      `)
      .eq('group_id', gId);
    
    if (!error && data) {
      setMembers(data as unknown as Member[]);
    }
  };

  const fetchMessages = async (gId: string) => {
    const { data, error } = await supabase
      .from('group_messages')
      .select(`
        *,
        profiles (
          display_name,
          avatar_url
        )
      `)
      .eq('group_id', gId)
      .order('created_at', { ascending: true })
      .limit(100);
    
    if (!error && data) {
      setMessages(data as unknown as Message[]);
    }
  };

  const createGroup = async () => {
    if (!newGroupName.trim() || !user) return;

    const { data: group, error: groupError } = await supabase
      .from('groups')
      .insert({
        name: newGroupName,
        owner_id: user.id
      })
      .select()
      .single();

    if (groupError) {
      toast.error('Erro ao criar grupo');
      return;
    }

    // Add owner as member
    await supabase
      .from('group_members')
      .insert({
        group_id: group.id,
        user_id: user.id
      });

    toast.success('Grupo criado!');
    setShowCreateModal(false);
    setNewGroupName('');
    fetchGroups();
    navigate(`/groups/${group.id}`);
  };

  const joinGroupByCode = async (code: string) => {
    if (!user) return;

    // Find group by invite code
    const { data: group, error } = await supabase
      .from('groups')
      .select('*')
      .eq('invite_code', code)
      .single();

    if (error || !group) {
      toast.error('Código de convite inválido');
      return;
    }

    // Check if already member
    const { data: existing } = await supabase
      .from('group_members')
      .select('id')
      .eq('group_id', group.id)
      .eq('user_id', user.id)
      .single();

    if (existing) {
      navigate(`/groups/${group.id}`);
      return;
    }

    // Join group
    const { error: joinError } = await supabase
      .from('group_members')
      .insert({
        group_id: group.id,
        user_id: user.id
      });

    if (joinError) {
      toast.error('Erro ao entrar no grupo');
      return;
    }

    toast.success(`Você entrou no grupo "${group.name}"!`);
    fetchGroups();
    navigate(`/groups/${group.id}`);
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedGroup || !user) return;

    setSending(true);
    const { error } = await supabase
      .from('group_messages')
      .insert({
        group_id: selectedGroup.id,
        user_id: user.id,
        content: newMessage,
        message_type: isVerse ? 'verse' : 'text'
      });

    if (error) {
      toast.error('Erro ao enviar mensagem');
    } else {
      setNewMessage('');
      setIsVerse(false);
    }
    setSending(false);
  };

  const copyInviteLink = () => {
    if (!selectedGroup) return;
    const link = `${window.location.origin}/groups?invite=${selectedGroup.invite_code}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    toast.success('Link copiado!');
    setTimeout(() => setCopied(false), 2000);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Group Chat View
  if (selectedGroup) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        
        <main className="flex-1 pt-20 pb-4 flex flex-col">
          <div className="container mx-auto max-w-3xl flex-1 flex flex-col px-4">
            {/* Group Header */}
            <Card variant="elevated" className="mb-4">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => {
                        setSelectedGroup(null);
                        navigate('/groups');
                      }}
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                      <h2 className="font-display font-bold text-foreground">{selectedGroup.name}</h2>
                      <p className="text-sm text-muted-foreground">{members.length} membros</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {/* Streak */}
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${getStreakBgColor(selectedGroup.streak_days)}`}>
                      <Flame className={`w-5 h-5 ${getStreakColor(selectedGroup.streak_days)}`} />
                      <span className={`font-bold ${getStreakColor(selectedGroup.streak_days)}`}>
                        {selectedGroup.streak_days}
                      </span>
                    </div>
                    
                    {/* Invite */}
                    <Button variant="outline" size="sm" onClick={copyInviteLink}>
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex gap-3 ${msg.user_id === user?.id ? 'flex-row-reverse' : ''}`}
                >
                  <Avatar className="w-8 h-8 flex-shrink-0">
                    <AvatarImage src={msg.profiles?.avatar_url || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs">
                      {msg.profiles?.display_name?.charAt(0).toUpperCase() || '?'}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className={`max-w-[70%] ${msg.user_id === user?.id ? 'text-right' : ''}`}>
                    <p className="text-xs text-muted-foreground mb-1">
                      {msg.profiles?.display_name || 'Anônimo'}
                    </p>
                    <div className={`rounded-2xl p-3 ${
                      msg.message_type === 'verse' 
                        ? 'bg-primary/10 border border-primary/20' 
                        : msg.user_id === user?.id 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-card border border-border'
                    }`}>
                      {msg.message_type === 'verse' && (
                        <BookOpen className="w-4 h-4 text-primary mb-1" />
                      )}
                      <p className={`text-sm ${msg.message_type === 'verse' ? 'italic' : ''}`}>
                        {msg.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Button
                variant={isVerse ? 'default' : 'outline'}
                size="icon"
                onClick={() => setIsVerse(!isVerse)}
                title="Enviar como versículo"
              >
                <BookOpen className="w-4 h-4" />
              </Button>
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder={isVerse ? 'Digite um versículo...' : 'Digite uma mensagem...'}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1"
              />
              <Button variant="divine" size="icon" onClick={sendMessage} disabled={sending}>
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Groups List View
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-celestial/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <main className="relative pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Meus Grupos</h1>
              <p className="text-muted-foreground">Cresça na fé junto com amigos</p>
            </div>
            <Button variant="divine" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Novo Grupo
            </Button>
          </div>

          {/* Create Modal */}
          {showCreateModal && (
            <Card variant="elevated" className="mb-6">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-4">Criar novo grupo</h3>
                <div className="flex gap-3">
                  <Input
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    placeholder="Nome do grupo..."
                    onKeyDown={(e) => e.key === 'Enter' && createGroup()}
                  />
                  <Button variant="divine" onClick={createGroup}>Criar</Button>
                  <Button variant="ghost" onClick={() => setShowCreateModal(false)}>Cancelar</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Groups List */}
          {groups.length === 0 ? (
            <Card variant="glass" className="text-center py-12">
              <CardContent>
                <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Nenhum grupo ainda</h3>
                <p className="text-muted-foreground mb-4">
                  Crie um grupo ou entre com um link de convite
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {groups.map((group) => (
                <Card 
                  key={group.id} 
                  variant="elevated" 
                  className="cursor-pointer hover:border-primary/30 transition-all"
                  onClick={() => navigate(`/groups/${group.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl ${getStreakBgColor(group.streak_days)} flex items-center justify-center`}>
                          <Flame className={`w-6 h-6 ${getStreakColor(group.streak_days)}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{group.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {group.streak_days} dias de streak 🔥
                          </p>
                        </div>
                      </div>
                      <div className={`text-2xl font-bold ${getStreakColor(group.streak_days)}`}>
                        {group.streak_days}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Groups;
