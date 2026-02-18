import { useEffect, useState } from "react";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Users, 
  Settings, 
  Package, 
  TrendingUp, 
  Home,
  MessageSquare,
  FileText,
  Pin,
  Search,
  Bell,
  User,
  LogOut,
  ChevronDown,
  Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { apiRequest } from "@/lib/queryClient";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [summary, setSummary] = useState<{ grossSales: number; orderCount: number; pendingOrders: number; lowStock: number } | null>(null);

  useEffect(() => {
    async function loadSummary() {
      try {
        const response = await apiRequest("GET", "/api/admin/summary");
        const data = await response.json();
        setSummary(data);
      } catch (_error) {
        setSummary(null);
      }
    }

    loadSummary();
  }, []);

  return (
    <div className="min-h-screen bg-[#f0f0f1] font-sans text-[13px] text-[#3c434a]">
      {/* WP Admin Bar */}
      <header className="fixed top-0 left-0 w-full h-[32px] bg-[#1d2327] text-[#f0f0f1] z-50 flex items-center justify-between px-3 text-[13px]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 hover:text-[#72aee6] cursor-pointer transition-colors">
            <span className="font-bold font-serif">W</span>
          </div>
          <div className="flex items-center gap-2 hover:text-[#72aee6] cursor-pointer transition-colors">
            <Home className="w-4 h-4" />
            <span>Tricorium</span>
          </div>
          <div className="flex items-center gap-2 hover:text-[#72aee6] cursor-pointer transition-colors">
            <MessageSquare className="w-4 h-4" />
            <span className="bg-[#d63638] text-white rounded-full px-1.5 py-[1px] text-[9px] font-bold">0</span>
          </div>
          <div className="flex items-center gap-2 hover:text-[#72aee6] cursor-pointer transition-colors">
            <span>Novo</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="hover:text-[#72aee6] cursor-pointer transition-colors flex items-center gap-2">
             <span>Olá, Admin</span>
             <User className="w-4 h-4" />
           </div>
        </div>
      </header>

      <div className="pt-[32px] flex min-h-screen">
        {/* WP Sidebar */}
        <aside className="w-[160px] bg-[#1d2327] text-[#f0f0f1] fixed h-full overflow-y-auto pb-10">
          <nav className="mt-2">
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Painel" 
              active={activeTab === "dashboard"} 
              onClick={() => setActiveTab("dashboard")} 
            />
            <div className="h-[1px] bg-[#3c434a] my-2 mx-3" />
            <SidebarItem icon={Pin} label="Posts" />
            <SidebarItem icon={FileText} label="Mídia" />
            <SidebarItem icon={FileText} label="Páginas" />
            <SidebarItem icon={MessageSquare} label="Comentários" />
            <div className="h-[1px] bg-[#3c434a] my-2 mx-3" />
            
            <div className="px-3 py-1 text-[11px] text-[#9caebf] font-medium uppercase tracking-wide">Loja</div>
            
            <SidebarItem 
              icon={ShoppingBag} 
              label="WooCommerce" 
              active={activeTab === "orders"} 
              onClick={() => setActiveTab("orders")} 
              hasSubmenu
            />
            <SidebarItem 
              icon={Package} 
              label="Produtos" 
              active={activeTab === "products"} 
              onClick={() => setActiveTab("products")} 
            />
            <SidebarItem 
              icon={TrendingUp} 
              label="Analytics" 
            />
            <SidebarItem 
              icon={Users} 
              label="Marketing" 
              active={activeTab === "partners"} 
              onClick={() => setActiveTab("partners")} 
            />
            
            <div className="h-[1px] bg-[#3c434a] my-2 mx-3" />
            <SidebarItem icon={Settings} label="Configurações" />
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="ml-[160px] flex-1 p-5">
          {activeTab === "dashboard" && <WPDashboard summary={summary} />}
          {activeTab === "orders" && <WPOrders />}
          {activeTab === "products" && <WPProducts />}
          {activeTab === "partners" && <WPPartners />}
        </main>
      </div>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick, hasSubmenu }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-3 py-2 text-[13px] transition-colors relative group ${
        active 
          ? "bg-[#2271b1] text-white font-medium" 
          : "text-[#f0f0f1] hover:bg-[#13171b] hover:text-[#72aee6]"
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon className={`w-4 h-4 ${active ? "text-white" : "text-[#a7aaad] group-hover:text-[#72aee6]"}`} />
        {label}
      </div>
      {hasSubmenu && <ChevronDown className="w-3 h-3 opacity-50" />}
      
      {active && (
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-[#72aee6] hidden" /> // WP doesn't strictly do this but good for focus
      )}
    </button>
  );
}

// --- Views (WP Styled) ---

function WPDashboard({ summary }: { summary: { grossSales: number; orderCount: number; pendingOrders: number; lowStock: number } | null }) {
  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-normal text-[#1d2327]">Painel</h1>
        <Button variant="outline" className="h-7 text-xs border-[#2271b1] text-[#2271b1] hover:bg-[#2271b1] hover:text-white">
          Opções de Tela
        </Button>
      </div>

      {/* WP Welcome Panel */}
      <div className="bg-white border border-[#c3c4c7] p-6 mb-6 flex justify-between items-start">
        <div>
          <h2 className="text-xl font-medium mb-2 text-[#1d2327]">Bem-vindo ao Tricorium</h2>
          <p className="text-[#646970] text-[15px]">Reunimos alguns links para você começar:</p>
          <div className="mt-6 flex gap-12">
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2"><LayoutDashboard className="w-4 h-4"/> Primeiros Passos</h3>
              <ul className="space-y-2 text-[#2271b1] underline decoration-transparent hover:decoration-current cursor-pointer">
                <li>Personalizar seu site</li>
                <li>Escrever seu primeiro post</li>
                <li>Ver sua loja</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2"><ShoppingBag className="w-4 h-4"/> Próximos Passos</h3>
              <ul className="space-y-2 text-[#2271b1] underline decoration-transparent hover:decoration-current cursor-pointer">
                <li>Adicionar um produto</li>
                <li>Configurar pagamentos</li>
                <li>Gerenciar pedidos</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* WP Widgets Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        <WPWidget title="Visão Geral do WooCommerce">
          <div className="grid grid-cols-2 gap-4 text-center py-4">
             <div className="p-4 bg-[#f6f7f7] border border-[#dcdcde]">
                <div className="text-2xl text-[#1d2327] mb-1 font-normal">{summary ? `R$ ${summary.grossSales.toFixed(2)}` : "—"}</div>
                <div className="text-xs uppercase text-[#646970] font-medium">Vendas Líquidas</div>
             </div>
             <div className="p-4 bg-[#f6f7f7] border border-[#dcdcde]">
                <div className="text-2xl text-[#1d2327] mb-1 font-normal">{summary ? summary.orderCount : "—"}</div>
                <div className="text-xs uppercase text-[#646970] font-medium">Pedidos</div>
             </div>
          </div>
          <ul className="mt-4 space-y-2 text-[#646970]">
             <li className="flex justify-between border-b border-[#f0f0f1] pb-2">
               <span className="text-[#2271b1]">Aguardando processamento</span> <span>{summary ? summary.pendingOrders : "—"}</span>
             </li>
             <li className="flex justify-between border-b border-[#f0f0f1] pb-2">
               <span className="text-[#2271b1]">Em espera</span> <span>1</span>
             </li>
             <li className="flex justify-between border-b border-[#f0f0f1] pb-2">
               <span className="text-[#2271b1]">Estoque baixo</span> <span>{summary ? summary.lowStock : "—"}</span>
             </li>
          </ul>
        </WPWidget>

        <WPWidget title="Atividade">
          <div className="space-y-4">
            <p className="text-[#646970] text-xs uppercase font-medium border-b border-[#f0f0f1] pb-2">Publicado Recentemente</p>
            <div className="flex gap-3 text-[#646970]">
               <div className="text-[#d63638]">16 Fev, 10:42</div>
               <div>
                 <a href="#" className="text-[#2271b1] font-medium hover:underline">Novo Kit Capilar Lançado!</a>
               </div>
            </div>
             <div className="flex gap-3 text-[#646970]">
               <div className="text-[#d63638]">15 Fev, 14:20</div>
               <div>
                 <a href="#" className="text-[#2271b1] font-medium hover:underline">Dicas de Uso do Tricorium</a>
               </div>
            </div>
          </div>
        </WPWidget>
      </div>
    </div>
  );
}

function WPOrders() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  if (selectedOrder) {
    // Order Detail View (WP Style)
    return (
      <div className="max-w-6xl">
        <div className="flex items-center gap-2 mb-4 text-[13px]">
           <span className="text-[#2271b1] cursor-pointer hover:underline" onClick={() => setSelectedOrder(null)}>Pedidos</span>
           <span className="text-[#646970]">&rsaquo;</span>
           <span className="font-semibold text-[#1d2327]">Pedido #{selectedOrder.id}</span>
        </div>
        
        <h1 className="text-2xl font-normal text-[#1d2327] mb-6">
          Editar Pedido #{selectedOrder.id} 
          <span className="text-sm text-[#646970] ml-2 font-normal">Pagamento via PIX. IP do cliente: 192.168.1.1</span>
        </h1>

        <div className="grid grid-cols-3 gap-5">
           <div className="col-span-2 space-y-5">
              {/* Order Items Meta Box */}
              <WPWidget title={`Pedido #${selectedOrder.id} detalhes`}>
                 <div className="grid grid-cols-3 gap-8 mb-6">
                    <div>
                       <h4 className="font-semibold mb-2">Geral</h4>
                       <p className="mb-1">Data de criação:</p>
                       <Input className="h-7 text-xs mb-2" defaultValue="2024-02-17 @ 14:30" />
                       <p className="mb-1">Status:</p>
                       <select className="w-full border border-[#8c8f94] rounded h-7 text-xs px-2">
                          <option>Pagamento pendente</option>
                          <option>Processando</option>
                          <option selected>Concluído</option>
                       </select>
                    </div>
                    <div>
                       <h4 className="font-semibold mb-2">Faturamento</h4>
                       <p className="text-[#2271b1] hover:underline cursor-pointer mb-1">{selectedOrder.client}</p>
                       <p>Rua das Flores, 123</p>
                       <p>São Paulo - SP</p>
                       <p className="mt-2">Email: <strong>cliente@email.com</strong></p>
                       <p>Tel: <strong>(11) 99999-9999</strong></p>
                    </div>
                    <div>
                       <h4 className="font-semibold mb-2">Entrega</h4>
                       <p className="text-[#2271b1] hover:underline cursor-pointer mb-1">{selectedOrder.client}</p>
                       <p>Rua das Flores, 123</p>
                       <p>São Paulo - SP</p>
                    </div>
                 </div>
              </WPWidget>

              <WPWidget title="Itens">
                 <Table>
                    <TableHeader className="bg-[#f0f0f1]">
                       <TableRow>
                          <TableHead className="font-normal text-[#1d2327]">Item</TableHead>
                          <TableHead className="font-normal text-[#1d2327]">Custo</TableHead>
                          <TableHead className="font-normal text-[#1d2327]">Qtde</TableHead>
                          <TableHead className="font-normal text-[#1d2327] text-right">Total</TableHead>
                       </TableRow>
                    </TableHeader>
                    <TableBody>
                       <TableRow>
                          <TableCell>
                             <div className="flex gap-3 items-center">
                                <div className="w-8 h-8 bg-gray-200 border border-[#c3c4c7]"></div>
                                <div>
                                   <div className="text-[#2271b1] font-medium">Tratamento Essencial</div>
                                   <div className="text-[#646970] text-xs">SKU: TRICO-02</div>
                                </div>
                             </div>
                          </TableCell>
                          <TableCell>R$ 197,00</TableCell>
                          <TableCell>x 1</TableCell>
                          <TableCell className="text-right">R$ 197,00</TableCell>
                       </TableRow>
                    </TableBody>
                 </Table>
                 <div className="flex justify-end mt-4 pt-4 border-t border-[#f0f0f1]">
                    <div className="w-48 space-y-2">
                       <div className="flex justify-between text-[#646970]">
                          <span>Subtotal itens:</span> <span>R$ 197,00</span>
                       </div>
                       <div className="flex justify-between text-[#646970]">
                          <span>Entrega:</span> <span>R$ 0,00</span>
                       </div>
                       <div className="flex justify-between font-bold text-[#1d2327] text-lg border-t border-[#c3c4c7] pt-2">
                          <span>Total:</span> <span>R$ 197,00</span>
                       </div>
                    </div>
                 </div>
              </WPWidget>
           </div>

           <div className="space-y-5">
              <WPWidget title="Ações do Pedido">
                 <div className="space-y-3">
                    <select className="w-full border border-[#8c8f94] rounded h-7 text-xs px-2 text-[#2c3338]">
                       <option>Enviar detalhes do pedido para o cliente</option>
                       <option>Reenviar notificação de novo pedido</option>
                       <option>Gerar permissões de download</option>
                    </select>
                    <div className="flex justify-end items-center gap-2 pt-2">
                       <span className="text-[#d63638] underline cursor-pointer text-xs">Mover para lixeira</span>
                       <Button className="h-7 text-xs bg-[#2271b1] hover:bg-[#135e96]">Atualizar</Button>
                    </div>
                 </div>
              </WPWidget>
              <WPWidget title="Notas do Pedido">
                 <ul className="space-y-3">
                    <li className="text-xs text-[#646970] bg-[#f0f0f1] p-2 rounded">
                       Status de pedido alterado de Pendente pagamento para Processando.
                       <div className="text-[10px] mt-1 text-[#8c8f94]">17 Fev @ 14:35</div>
                    </li>
                    <li className="text-xs text-[#646970] bg-[#f0f0f1] p-2 rounded">
                       Estoque reduzido: Tricorium Hair (2).
                       <div className="text-[10px] mt-1 text-[#8c8f94]">17 Fev @ 14:30</div>
                    </li>
                 </ul>
              </WPWidget>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-normal text-[#1d2327]">
          Pedidos 
          <Button variant="outline" className="ml-3 h-7 text-xs border-[#2271b1] text-[#2271b1] hover:bg-[#2271b1] hover:text-white">Adicionar pedido</Button>
        </h1>
        <div className="flex gap-2">
           <Input placeholder="Pesquisar pedidos..." className="h-7 w-48 text-xs border-[#8c8f94]" />
           <Button variant="outline" className="h-7 text-xs border-[#8c8f94] text-[#2c3338]">Pesquisar pedidos</Button>
        </div>
      </div>

      <div className="flex gap-1 text-[13px] text-[#646970] mb-3">
         <span className="text-[#1d2327] font-semibold">Tudo (15)</span> | 
         <span className="text-[#2271b1] hover:underline cursor-pointer">Processando (3)</span> | 
         <span className="text-[#2271b1] hover:underline cursor-pointer">Em espera (1)</span> | 
         <span className="text-[#2271b1] hover:underline cursor-pointer">Concluído (11)</span>
      </div>

      <div className="flex justify-between mb-3">
         <div className="flex gap-2">
            <select className="h-7 text-xs border-[#8c8f94] rounded px-2 text-[#2c3338] bg-white">
               <option>Ações em massa</option>
               <option>Mover para lixeira</option>
            </select>
            <Button variant="outline" className="h-7 text-xs border-[#8c8f94] text-[#2c3338]">Aplicar</Button>
            
            <select className="h-7 text-xs border-[#8c8f94] rounded px-2 text-[#2c3338] bg-white ml-2">
               <option>Todas as datas</option>
               <option>Fevereiro 2026</option>
            </select>
            <Button variant="outline" className="h-7 text-xs border-[#8c8f94] text-[#2c3338]">Filtrar</Button>
         </div>
         <div className="text-xs text-[#646970] flex items-center">
            15 itens
         </div>
      </div>

      <div className="bg-white border border-[#c3c4c7] shadow-[0_1px_1px_rgba(0,0,0,0.04)]">
        <Table>
          <TableHeader className="bg-white">
            <TableRow className="border-b border-[#c3c4c7]">
              <TableHead className="w-8 py-2"><Checkbox className="border-[#8c8f94] rounded-sm" /></TableHead>
              <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">Pedido</TableHead>
              <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">Data</TableHead>
              <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">Status</TableHead>
              <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">Faturamento</TableHead>
              <TableHead className="font-medium text-[#2c3338] py-2 text-[14px] text-right">Total</TableHead>
              <TableHead className="w-16 py-2 text-center text-[14px]">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              { id: "1024", client: "Ana Silva", date: "10 mins atrás", status: "Processando", total: "R$ 197,00", badge: "bg-[#c6e1c6] text-[#5b841b]" },
              { id: "1023", client: "Carlos Souza", date: "2 horas atrás", status: "Aguardando", total: "R$ 119,00", badge: "bg-[#f8dda7] text-[#94660c]" },
              { id: "1022", client: "Fernanda Lima", date: "16/02/2026", status: "Concluído", total: "R$ 279,00", badge: "bg-[#e5e5e5] text-[#646970]" },
              { id: "1021", client: "Roberto Dias", date: "16/02/2026", status: "Concluído", total: "R$ 197,00", badge: "bg-[#e5e5e5] text-[#646970]" },
              { id: "1020", client: "Julia Mendes", date: "15/02/2026", status: "Concluído", total: "R$ 119,00", badge: "bg-[#e5e5e5] text-[#646970]" },
            ].map((order, i) => (
              <TableRow 
                key={order.id} 
                className={`border-b border-[#f0f0f1] hover:bg-[#f6f7f7] cursor-pointer ${i % 2 === 0 ? "bg-white" : "bg-[#fcfcfc]"}`}
                onClick={() => setSelectedOrder(order)}
              >
                <TableCell className="py-2"><Checkbox className="border-[#8c8f94] rounded-sm" /></TableCell>
                <TableCell className="py-2 font-semibold text-[#2271b1]">#{order.id} <span className="text-[#1d2327] font-normal ml-1">Ana Silva</span></TableCell>
                <TableCell className="py-2 text-[#646970]">{order.date}</TableCell>
                <TableCell className="py-2">
                  <span className={`px-2 py-1 rounded text-[11px] font-bold ${order.badge} border border-transparent`}>
                    {order.status}
                  </span>
                </TableCell>
                <TableCell className="py-2 text-[#646970]">
                   Rua das Flores, 123
                </TableCell>
                <TableCell className="py-2 text-right font-medium text-[#2271b1]">{order.total}</TableCell>
                <TableCell className="py-2 text-center">
                   <div className="flex justify-center gap-2">
                      <Eye className="w-4 h-4 text-[#a7aaad] hover:text-[#2271b1]" />
                   </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function WPProducts() {
   return (
      <div className="max-w-6xl">
         <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-normal text-[#1d2327]">
               Produtos
               <Button variant="outline" className="ml-3 h-7 text-xs border-[#2271b1] text-[#2271b1] hover:bg-[#2271b1] hover:text-white">Adicionar novo</Button>
            </h1>
            <div className="flex gap-2">
               <Input placeholder="Pesquisar produtos..." className="h-7 w-48 text-xs border-[#8c8f94]" />
               <Button variant="outline" className="h-7 text-xs border-[#8c8f94] text-[#2c3338]">Pesquisar produtos</Button>
            </div>
         </div>

         <div className="bg-white border border-[#c3c4c7] shadow-[0_1px_1px_rgba(0,0,0,0.04)]">
            <Table>
               <TableHeader className="bg-white">
                  <TableRow className="border-b border-[#c3c4c7]">
                     <TableHead className="w-8 py-2"><Checkbox className="border-[#8c8f94] rounded-sm" /></TableHead>
                     <TableHead className="w-12 py-2">Imagem</TableHead>
                     <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">Nome</TableHead>
                     <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">SKU</TableHead>
                     <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">Estoque</TableHead>
                     <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">Preço</TableHead>
                     <TableHead className="font-medium text-[#2c3338] py-2 text-[14px]">Data</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {[
                     { name: "Tratamento Inicial (1 Pote)", sku: "TRICO-01", stock: "Em estoque (145)", price: "R$ 119,00" },
                     { name: "Tratamento Essencial (2 Potes)", sku: "TRICO-02", stock: "Em estoque (89)", price: "R$ 197,00" },
                     { name: "Tratamento Completo (3 Potes)", sku: "TRICO-03", stock: "Em estoque (42)", price: "R$ 279,00" },
                  ].map((prod, i) => (
                     <TableRow key={i} className="border-b border-[#f0f0f1] hover:bg-[#f6f7f7] group">
                        <TableCell className="py-2"><Checkbox className="border-[#8c8f94] rounded-sm" /></TableCell>
                        <TableCell className="py-2"><div className="w-8 h-8 bg-gray-200 border border-[#c3c4c7]"></div></TableCell>
                        <TableCell className="py-2">
                           <div className="text-[#2271b1] font-semibold text-[13px]">{prod.name}</div>
                           <div className="text-[11px] text-[#2271b1] opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="hover:underline cursor-pointer">ID: 154</span> | 
                              <span className="hover:underline cursor-pointer ml-1">Editar</span> | 
                              <span className="hover:underline cursor-pointer ml-1">Edição Rápida</span> | 
                              <span className="hover:underline cursor-pointer text-[#d63638] ml-1">Lixeira</span>
                           </div>
                        </TableCell>
                        <TableCell className="py-2 text-[#646970]">{prod.sku}</TableCell>
                        <TableCell className="py-2 text-[#5b841b] font-medium">{prod.stock}</TableCell>
                        <TableCell className="py-2 text-[#646970]">{prod.price}</TableCell>
                        <TableCell className="py-2 text-[#646970]">Publicado<br/>16/02/2026</TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>
      </div>
   )
}

function WPPartners() {
   return (
      <div className="max-w-6xl">
         <h1 className="text-2xl font-normal text-[#1d2327] mb-4">Leads de Parceiros</h1>
         
         <div className="bg-white border border-[#c3c4c7] shadow-[0_1px_1px_rgba(0,0,0,0.04)] p-0">
            <Table>
               <TableHeader>
                  <TableRow className="bg-white border-b border-[#c3c4c7]">
                     <TableHead className="font-medium text-[#2c3338]">Empresa</TableHead>
                     <TableHead className="font-medium text-[#2c3338]">Contato</TableHead>
                     <TableHead className="font-medium text-[#2c3338]">Email</TableHead>
                     <TableHead className="font-medium text-[#2c3338]">Cidade</TableHead>
                     <TableHead className="font-medium text-[#2c3338]">Data</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {[
                     { name: "Salão Belleza", contact: "Maria Oliveira", email: "maria@belleza.com", city: "São Paulo, SP" },
                     { name: "Barbearia Vip", contact: "João Paulo", email: "joao@vipbarber.com", city: "Rio de Janeiro, RJ" },
                     { name: "Studio Hair", contact: "Carla Mendes", email: "contato@studiohair.com", city: "Curitiba, PR" },
                  ].map((lead, i) => (
                     <TableRow key={i} className="border-b border-[#f0f0f1] hover:bg-[#f6f7f7]">
                        <TableCell className="py-3 text-[#2271b1] font-semibold">{lead.name}</TableCell>
                        <TableCell className="py-3 text-[#646970]">{lead.contact}</TableCell>
                        <TableCell className="py-3 text-[#2271b1]">{lead.email}</TableCell>
                        <TableCell className="py-3 text-[#646970]">{lead.city}</TableCell>
                        <TableCell className="py-3 text-[#646970]">17/02/2026</TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>
      </div>
   )
}

function WPWidget({ title, children }: any) {
  return (
    <div className="bg-white border border-[#c3c4c7] shadow-[0_1px_1px_rgba(0,0,0,0.04)]">
      <div className="px-3 py-2 border-b border-[#c3c4c7] flex justify-between items-center">
        <h2 className="font-semibold text-[14px] text-[#1d2327]">{title}</h2>
        <ChevronDown className="w-4 h-4 text-[#a7aaad] cursor-pointer" />
      </div>
      <div className="p-4">
        {children}
      </div>
    </div>
  );
}
