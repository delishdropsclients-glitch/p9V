import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, PackagePlus, LogOut, TrendingUp, Eye, DollarSign, Package, Upload, List, Edit, Trash2 } from 'lucide-react';
import { products, Product } from '../data/products';
import Logo from '../components/Logo';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'manage' | 'add' | 'edit'>('overview');
  const [refresh, setRefresh] = useState(0); // Used to force re-render after deletion

  // --- ADD PRODUCT STATE ---
  const [newProduct, setNewProduct] = useState({
    name: '', category: 'Consommable', price: '', description: '', chineseName: '', priority: '★★★★★', weight: ''
  });
  const [mainImageFile, setMainImageFile] = useState<File | null>(null);
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);

  // --- EDIT PRODUCT STATE ---
  const [editForm, setEditForm] = useState<any>({});
  const [editMainImageFile, setEditMainImageFile] = useState<File | null>(null);
  const [editGalleryFiles, setEditGalleryFiles] = useState<File[]>([]);

  // --- HANDLERS ---
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      id: 'p' + Date.now(),
      name: newProduct.name,
      category: newProduct.category,
      price: parseFloat(newProduct.price) || 0,
      image: mainImageFile ? URL.createObjectURL(mainImageFile) : 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500&q=80',
      description: newProduct.description,
      chineseName: newProduct.chineseName,
      priority: newProduct.priority,
      weight: parseFloat(newProduct.weight) || 0,
      gallery: galleryFiles.map(f => URL.createObjectURL(f))
    };
    
    products.unshift(product);
    alert('Produit ajouté avec succès !');
    setActiveTab('manage');
    setNewProduct({ name: '', category: 'Consommable', price: '', description: '', chineseName: '', priority: '★★★★★', weight: '' });
    setMainImageFile(null);
    setGalleryFiles([]);
  };

  const startEditing = (product: Product) => {
    setEditForm({ ...product });
    setEditMainImageFile(null);
    setEditGalleryFiles([]);
    setActiveTab('edit');
  };

  const handleUpdateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const index = products.findIndex(p => p.id === editForm.id);
    if (index !== -1) {
      products[index] = {
        ...products[index],
        ...editForm,
        price: parseFloat(editForm.price.toString()) || 0,
        weight: parseFloat(editForm.weight.toString()) || 0,
        image: editMainImageFile ? URL.createObjectURL(editMainImageFile) : products[index].image,
        gallery: editGalleryFiles.length > 0 ? editGalleryFiles.map(f => URL.createObjectURL(f)) : products[index].gallery
      };
    }
    alert('Produit modifié avec succès !');
    setActiveTab('manage');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      const index = products.findIndex(p => p.id === id);
      if (index > -1) {
        products.splice(index, 1);
        setRefresh(r => r + 1); // Force re-render
      }
    }
  };

  return (
    <div className="min-h-screen bg-background-dark flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-card-dark border-b md:border-r border-white/5 p-6 flex flex-col">
        <Logo size={24} className="mb-8 hidden md:flex" />
        <nav className="flex-1 space-y-2 flex md:flex-col overflow-x-auto md:overflow-visible">
          <button onClick={() => setActiveTab('overview')} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap ${activeTab === 'overview' ? 'bg-primary/10 text-primary' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
            <BarChart3 size={20} /> <span className="font-medium">Vue d'ensemble</span>
          </button>
          <button onClick={() => setActiveTab('manage')} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap ${activeTab === 'manage' ? 'bg-primary/10 text-primary' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
            <List size={20} /> <span className="font-medium">Gérer le catalogue</span>
          </button>
          <button onClick={() => setActiveTab('add')} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors whitespace-nowrap ${activeTab === 'add' ? 'bg-primary/10 text-primary' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
            <PackagePlus size={20} /> <span className="font-medium">Ajouter un produit</span>
          </button>
        </nav>
        <button onClick={() => navigate('/')} className="mt-4 md:mt-auto flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white transition-colors">
          <LogOut size={20} /> <span className="font-medium">Retour au site</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-in fade-in">
            <h2 className="text-2xl font-bold">Tableau de bord</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-card-dark p-5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4"><DollarSign size={20} /></div>
                <p className="text-sm text-slate-400 mb-1">Ventes (Mois)</p>
                <p className="text-2xl font-bold">4 250 €</p>
              </div>
              <div className="bg-card-dark p-5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4"><Eye size={20} /></div>
                <p className="text-sm text-slate-400 mb-1">Vues (Mois)</p>
                <p className="text-2xl font-bold">12.4k</p>
              </div>
              <div className="bg-card-dark p-5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4"><Package size={20} /></div>
                <p className="text-sm text-slate-400 mb-1">Produits Actifs</p>
                <p className="text-2xl font-bold">{products.length}</p>
              </div>
              <div className="bg-card-dark p-5 rounded-2xl border border-white/5">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 text-purple-500 flex items-center justify-center mb-4"><TrendingUp size={20} /></div>
                <p className="text-sm text-slate-400 mb-1">Taux de Conv.</p>
                <p className="text-2xl font-bold">3.2%</p>
              </div>
            </div>

            <h3 className="text-lg font-bold mt-8 mb-4">Produits les plus vus</h3>
            <div className="bg-card-dark rounded-2xl border border-white/5 overflow-hidden">
              {products.slice(0, 4).map((p, i) => (
                <div key={p.id} className="flex items-center gap-4 p-4 border-b border-white/5 last:border-0">
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-bold text-sm">{p.name}</p>
                    <p className="text-xs text-slate-400">{p.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{p.price} €</p>
                    <p className="text-xs text-slate-500">{850 - i * 120} vues</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'manage' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Gérer le catalogue</h2>
              <button onClick={() => setActiveTab('add')} className="bg-primary text-background-dark px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:opacity-90 transition-opacity">
                <PackagePlus size={16} /> Nouveau Produit
              </button>
            </div>
            
            <div className="bg-card-dark rounded-3xl border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-slate-400">
                    <tr>
                      <th className="p-4 font-medium">Produit</th>
                      <th className="p-4 font-medium">Catégorie</th>
                      <th className="p-4 font-medium">Prix</th>
                      <th className="p-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                          <span className="font-bold">{p.name}</span>
                        </td>
                        <td className="p-4 text-slate-300">{p.category}</td>
                        <td className="p-4 font-bold text-primary">{p.price} €</td>
                        <td className="p-4 text-right">
                          <button onClick={() => startEditing(p)} className="p-2 text-slate-400 hover:text-white transition-colors" title="Modifier">
                            <Edit size={18} />
                          </button>
                          <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Supprimer">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'add' && (
          <div className="max-w-3xl animate-in fade-in pb-12">
            <h2 className="text-2xl font-bold mb-6">Ajouter un nouveau produit</h2>
            <form onSubmit={handleAddProduct} className="space-y-6 bg-card-dark p-6 md:p-8 rounded-3xl border border-white/5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Nom du produit (FR)</label>
                  <input type="text" required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all" placeholder="Ex: Casque intégral" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Prix de vente (€)</label>
                  <input type="number" step="0.01" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all" placeholder="0.00" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Catégorie</label>
                  <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all appearance-none">
                    <option value="Consommable">Consommable</option>
                    <option value="Equipement">Equipement</option>
                    <option value="Accessoires">Accessoires</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Poids (kg)</label>
                  <input type="number" step="0.1" value={newProduct.weight} onChange={e => setNewProduct({...newProduct, weight: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all" placeholder="1.5" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Priorité d'affichage</label>
                  <select value={newProduct.priority} onChange={e => setNewProduct({...newProduct, priority: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all appearance-none">
                    <option value="★★★★★">★★★★★ (Haute)</option>
                    <option value="★★★★☆">★★★★☆ (Moyenne)</option>
                    <option value="★★★☆☆">★★★☆☆ (Normale)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Image Principale</label>
                  <label className="flex items-center gap-3 p-4 rounded-xl bg-input-dark border border-dashed border-white/20 cursor-pointer hover:bg-white/5 transition-colors">
                    <Upload size={20} className="text-slate-500" />
                    <span className="text-sm text-slate-300 line-clamp-1 flex-1">
                      {mainImageFile ? mainImageFile.name : 'Choisir une image...'}
                    </span>
                    <input type="file" accept="image/*" className="hidden" onChange={e => setMainImageFile(e.target.files?.[0] || null)} />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Images de Description (Galerie)</label>
                  <label className="flex items-center gap-3 p-4 rounded-xl bg-input-dark border border-dashed border-white/20 cursor-pointer hover:bg-white/5 transition-colors">
                    <Upload size={20} className="text-slate-500" />
                    <span className="text-sm text-slate-300 line-clamp-1 flex-1">
                      {galleryFiles.length > 0 ? `${galleryFiles.length} image(s) sélectionnée(s)` : 'Choisir jusqu\'à 10 images...'}
                    </span>
                    <input type="file" accept="image/*" multiple className="hidden" onChange={e => setGalleryFiles(Array.from(e.target.files || []).slice(0, 10))} />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Description détaillée</label>
                <textarea required value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all min-h-[150px]" placeholder="Description complète du produit, caractéristiques, avantages..."></textarea>
              </div>

              <button type="submit" className="w-full bg-primary text-background-dark font-black py-4 rounded-xl flex items-center justify-center gap-2 glow-primary active:scale-95 transition-all uppercase tracking-widest mt-8">
                <PackagePlus size={20} /> Publier le produit
              </button>
            </form>
          </div>
        )}

        {activeTab === 'edit' && (
          <div className="max-w-3xl animate-in fade-in pb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Modifier le produit</h2>
              <button onClick={() => setActiveTab('manage')} className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
                Annuler
              </button>
            </div>
            <form onSubmit={handleUpdateProduct} className="space-y-6 bg-card-dark p-6 md:p-8 rounded-3xl border border-white/5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Nom du produit (FR)</label>
                  <input type="text" required value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Prix de vente (€)</label>
                  <input type="number" step="0.01" required value={editForm.price || ''} onChange={e => setEditForm({...editForm, price: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Catégorie</label>
                  <select value={editForm.category || 'Consommable'} onChange={e => setEditForm({...editForm, category: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all appearance-none">
                    <option value="Consommable">Consommable</option>
                    <option value="Equipement">Equipement</option>
                    <option value="Accessoires">Accessoires</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Poids (kg)</label>
                  <input type="number" step="0.1" value={editForm.weight || ''} onChange={e => setEditForm({...editForm, weight: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Priorité d'affichage</label>
                  <select value={editForm.priority || '★★★★★'} onChange={e => setEditForm({...editForm, priority: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all appearance-none">
                    <option value="★★★★★">★★★★★ (Haute)</option>
                    <option value="★★★★☆">★★★★☆ (Moyenne)</option>
                    <option value="★★★☆☆">★★★☆☆ (Normale)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Remplacer l'Image Principale</label>
                  <label className="flex items-center gap-3 p-4 rounded-xl bg-input-dark border border-dashed border-white/20 cursor-pointer hover:bg-white/5 transition-colors">
                    <Upload size={20} className="text-slate-500" />
                    <span className="text-sm text-slate-300 line-clamp-1 flex-1">
                      {editMainImageFile ? editMainImageFile.name : 'Garder l\'image actuelle...'}
                    </span>
                    <input type="file" accept="image/*" className="hidden" onChange={e => setEditMainImageFile(e.target.files?.[0] || null)} />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Remplacer la Galerie</label>
                  <label className="flex items-center gap-3 p-4 rounded-xl bg-input-dark border border-dashed border-white/20 cursor-pointer hover:bg-white/5 transition-colors">
                    <Upload size={20} className="text-slate-500" />
                    <span className="text-sm text-slate-300 line-clamp-1 flex-1">
                      {editGalleryFiles.length > 0 ? `${editGalleryFiles.length} nouvelle(s) image(s)` : 'Garder la galerie actuelle...'}
                    </span>
                    <input type="file" accept="image/*" multiple className="hidden" onChange={e => setEditGalleryFiles(Array.from(e.target.files || []).slice(0, 10))} />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Description détaillée</label>
                <textarea required value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})} className="w-full bg-input-dark border-transparent focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl py-3 px-4 outline-none transition-all min-h-[150px]"></textarea>
              </div>

              <button type="submit" className="w-full bg-primary text-background-dark font-black py-4 rounded-xl flex items-center justify-center gap-2 glow-primary active:scale-95 transition-all uppercase tracking-widest mt-8">
                <Edit size={20} /> Sauvegarder les modifications
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
