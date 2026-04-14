"use client";

import { useState, useEffect } from "react";
import { getBrands, addBrand, deleteBrand, getDevices, addDevice, deleteDevice, getParts, addPart, deletePart, initializeDatabase, getErrorReports, deleteErrorReport, updateErrorReportStatus } from "@/app/actions/inventory";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Smartphone, Box, Layers, Database, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function AdminDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"brands" | "devices" | "parts" | "errors">("brands");
  
  const [brands, setBrands] = useState<any[]>([]);
  const [devices, setDevices] = useState<any[]>([]);
  const [parts, setParts] = useState<any[]>([]);
  const [errors, setErrors] = useState<any[]>([]);
  
  const [isLoading, setIsLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    setDbError(null);
    try {
      const [brandsData, devicesData, partsData, errorsData] = await Promise.all([
        getBrands(),
        getDevices(),
        getParts(),
        getErrorReports()
      ]);
      setBrands(brandsData);
      setDevices(devicesData);
      setParts(partsData);
      setErrors(errorsData);
    } catch (error: any) {
      console.error("Error fetching data:", error);
      if (error.message?.includes('relation "brands" does not exist') || error.message?.includes('relation')) {
        setDbError("Database tables are not initialized.");
      } else {
        setDbError(error.message || "Failed to load data.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInitialize = async () => {
    setIsInitializing(true);
    try {
      const res = await initializeDatabase();
      if (res.success) {
        await fetchData();
      } else {
        alert("Failed to initialize database: " + res.error);
      }
    } catch (e) {
      alert("An error occurred during initialization.");
    } finally {
      setIsInitializing(false);
    }
  };

  const handleDelete = async (collectionName: string, id: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      try {
        if (collectionName === "brands") await deleteBrand(id);
        if (collectionName === "devices") await deleteDevice(id);
        if (collectionName === "parts") await deletePart(id);
        if (collectionName === "errors") await deleteErrorReport(id);
        fetchData();
      } catch (error) {
        console.error("Error deleting document:", error);
        alert("Failed to delete item.");
      }
    }
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      await updateErrorReportStatus(id, newStatus);
      fetchData();
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status.");
    }
  };

  const unresolvedErrorsCount = errors.filter(e => e.status !== 'solution provided').length;
  const isTechnician = user?.role === 'technician';

  if (dbError) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-surface border border-border rounded-xl text-center">
        <Database className="w-12 h-12 text-text-muted mb-4" />
        <h2 className="h3 mb-2">Database Not Initialized</h2>
        <p className="text-text-subtle mb-6 max-w-md">
          It looks like the Postgres database tables haven&apos;t been created yet. Click the button below to set up the schema and insert initial data.
        </p>
        <Button onClick={handleInitialize} disabled={isInitializing} className="gap-2">
          {isInitializing ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Database className="w-4 h-4" />
          )}
          {isInitializing ? "Initializing..." : "Initialize Database"}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Tabs */}
      <aside className="w-full md:w-64 space-y-2 shrink-0">
        <button
          onClick={() => setActiveTab("brands")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === "brands" ? 'bg-accent text-white' : 'text-text-muted hover:bg-surface-alt hover:text-text-primary'}`}
        >
          <Layers className="w-4 h-4" />
          Brands
        </button>
        <button
          onClick={() => setActiveTab("devices")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === "devices" ? 'bg-accent text-white' : 'text-text-muted hover:bg-surface-alt hover:text-text-primary'}`}
        >
          <Smartphone className="w-4 h-4" />
          Devices
        </button>
        <button
          onClick={() => setActiveTab("parts")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === "parts" ? 'bg-accent text-white' : 'text-text-muted hover:bg-surface-alt hover:text-text-primary'}`}
        >
          <Box className="w-4 h-4" />
          Parts
        </button>
        <button
          onClick={() => setActiveTab("errors")}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === "errors" ? 'bg-accent text-white' : 'text-text-muted hover:bg-surface-alt hover:text-text-primary'}`}
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-4 h-4" />
            Error Reports
          </div>
          {unresolvedErrorsCount > 0 && (
            <span className="bg-danger text-white text-[10px] px-2 py-0.5 rounded-full">
              {unresolvedErrorsCount}
            </span>
          )}
        </button>
      </aside>

      {/* Content Area */}
      <div className="flex-1 bg-surface border border-border rounded-xl p-6">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
            {activeTab === "brands" && (
              <BrandsManager brands={brands} onRefresh={fetchData} onDelete={(id) => handleDelete("brands", id)} isTechnician={isTechnician} />
            )}
            {activeTab === "devices" && (
              <DevicesManager devices={devices} brands={brands} onRefresh={fetchData} onDelete={(id) => handleDelete("devices", id)} isTechnician={isTechnician} />
            )}
            {activeTab === "parts" && (
              <PartsManager parts={parts} devices={devices} onRefresh={fetchData} onDelete={(id) => handleDelete("parts", id)} isTechnician={isTechnician} />
            )}
            {activeTab === "errors" && (
              <ErrorsManager errors={errors} onDelete={(id) => handleDelete("errors", id)} onStatusChange={handleStatusChange} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ErrorsManager({ errors, onDelete, onStatusChange }: { errors: any[], onDelete: (id: number) => void, onStatusChange: (id: number, status: string) => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="h3">Error Reports</h2>
      </div>

      <div className="divide-y divide-border">
        {errors.map(error => (
          <div key={error.id} className="py-4 flex flex-col sm:flex-row items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold text-text-primary">{error.user_email || 'Guest'}</span>
                <span className="text-xs text-text-subtle">• {new Date(error.created_at).toLocaleString()}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold ${
                  error.status === 'solution provided' ? 'bg-success/20 text-success' : 
                  error.status === 'investigated' ? 'bg-accent/20 text-accent' : 
                  'bg-danger/20 text-danger'
                }`}>
                  {error.status || 'reported'}
                </span>
              </div>
              <div className="text-sm font-mono text-text-muted bg-surface-alt px-2 py-1 rounded inline-block mb-2">
                {error.route}
              </div>
              <div className="text-sm text-danger mb-2 font-mono break-all">
                {error.error_message}
              </div>
              {error.user_message && (
                <div className="text-sm bg-surface-alt p-3 rounded-lg border border-border">
                  <span className="font-bold text-xs uppercase tracking-wider text-text-subtle block mb-1">User Comment:</span>
                  {error.user_message}
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:items-end gap-2 shrink-0 w-full sm:w-auto">
              <select 
                className="lab-input text-sm py-1.5"
                value={error.status || 'reported'}
                onChange={(e) => onStatusChange(error.id, e.target.value)}
              >
                <option value="reported">Reported</option>
                <option value="investigated">Investigated</option>
                <option value="solution provided">Solution Provided</option>
              </select>
              <Button variant="outline" size="sm" className="text-danger hover:bg-danger/10 w-full sm:w-auto" onClick={() => onDelete(error.id)}>
                <Trash2 className="w-4 h-4 mr-2" /> Delete
              </Button>
            </div>
          </div>
        ))}
        {errors.length === 0 && <div className="py-8 text-center text-text-muted">No error reports found.</div>}
      </div>
    </div>
  );
}

function BrandsManager({ brands, onRefresh, onDelete, isTechnician }: { brands: any[], onRefresh: () => void, onDelete: (id: number) => void, isTechnician: boolean }) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: "", slug: "", logoUrl: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isTechnician) return;
    try {
      await addBrand(formData);
      setIsAdding(false);
      setFormData({ name: "", slug: "", logoUrl: "" });
      onRefresh();
    } catch (error) {
      console.error("Error adding brand:", error);
      alert("Failed to add brand.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="h3">Manage Brands</h2>
        {!isAdding && !isTechnician && (
          <Button onClick={() => setIsAdding(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Add Brand
          </Button>
        )}
      </div>

      {isAdding && !isTechnician && (
        <form onSubmit={handleSubmit} className="p-4 border border-border rounded-lg space-y-4 bg-surface-alt">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Name</label>
              <input required type="text" className="lab-input w-full" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Slug</label>
              <input required type="text" className="lab-input w-full" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-text-subtle mb-1">Logo URL (optional)</label>
              <input type="url" className="lab-input w-full" value={formData.logoUrl} onChange={e => setFormData({...formData, logoUrl: e.target.value})} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="divide-y divide-border">
        {brands.map(brand => (
          <div key={brand.id} className="py-4 flex items-center justify-between">
            <div>
              <div className="font-bold text-text-primary">{brand.name}</div>
              <div className="text-xs text-text-subtle">Slug: {brand.slug}</div>
            </div>
            {!isTechnician && (
              <Button variant="outline" size="icon" className="text-danger hover:bg-danger/10" onClick={() => onDelete(brand.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        ))}
        {brands.length === 0 && <div className="py-8 text-center text-text-muted">No brands found.</div>}
      </div>
    </div>
  );
}

function DevicesManager({ devices, brands, onRefresh, onDelete, isTechnician }: { devices: any[], brands: any[], onRefresh: () => void, onDelete: (id: number) => void, isTechnician: boolean }) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: "", slug: "", brandId: "", releaseYear: new Date().getFullYear(), imageUrl: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isTechnician) return;
    try {
      await addDevice({
        ...formData,
        brandId: Number(formData.brandId),
        releaseYear: Number(formData.releaseYear)
      });
      setIsAdding(false);
      setFormData({ name: "", slug: "", brandId: "", releaseYear: new Date().getFullYear(), imageUrl: "" });
      onRefresh();
    } catch (error) {
      console.error("Error adding device:", error);
      alert("Failed to add device.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="h3">Manage Devices</h2>
        {!isAdding && !isTechnician && (
          <Button onClick={() => setIsAdding(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Add Device
          </Button>
        )}
      </div>

      {isAdding && !isTechnician && (
        <form onSubmit={handleSubmit} className="p-4 border border-border rounded-lg space-y-4 bg-surface-alt">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Name</label>
              <input required type="text" className="lab-input w-full" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Slug</label>
              <input required type="text" className="lab-input w-full" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Brand</label>
              <select required className="lab-input w-full bg-bg" value={formData.brandId} onChange={e => setFormData({...formData, brandId: e.target.value})}>
                <option value="">Select Brand</option>
                {brands.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Release Year</label>
              <input required type="number" className="lab-input w-full" value={formData.releaseYear} onChange={e => setFormData({...formData, releaseYear: parseInt(e.target.value)})} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-text-subtle mb-1">Image URL (optional)</label>
              <input type="url" className="lab-input w-full" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="divide-y divide-border">
        {devices.map(device => {
          const brand = brands.find(b => b.id === device.brand_id);
          return (
            <div key={device.id} className="py-4 flex items-center justify-between">
              <div>
                <div className="font-bold text-text-primary">{device.name}</div>
                <div className="text-xs text-text-subtle">Brand: {brand?.name || 'Unknown'} • Year: {device.release_year}</div>
              </div>
              {!isTechnician && (
                <Button variant="outline" size="icon" className="text-danger hover:bg-danger/10" onClick={() => onDelete(device.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          );
        })}
        {devices.length === 0 && <div className="py-8 text-center text-text-muted">No devices found.</div>}
      </div>
    </div>
  );
}

function PartsManager({ parts, devices, onRefresh, onDelete, isTechnician }: { parts: any[], devices: any[], onRefresh: () => void, onDelete: (id: number) => void, isTechnician: boolean }) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: "", sku: "", deviceId: "", category: "", price: 0, stock: 0, imageUrl: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isTechnician) return;
    try {
      await addPart({
        ...formData,
        deviceId: Number(formData.deviceId),
        price: Number(formData.price),
        stock: Number(formData.stock)
      });
      setIsAdding(false);
      setFormData({ name: "", sku: "", deviceId: "", category: "", price: 0, stock: 0, imageUrl: "" });
      onRefresh();
    } catch (error) {
      console.error("Error adding part:", error);
      alert("Failed to add part.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="h3">Manage Parts</h2>
        {!isAdding && !isTechnician && (
          <Button onClick={() => setIsAdding(true)} className="gap-2">
            <Plus className="w-4 h-4" /> Add Part
          </Button>
        )}
      </div>

      {isAdding && !isTechnician && (
        <form onSubmit={handleSubmit} className="p-4 border border-border rounded-lg space-y-4 bg-surface-alt">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Name</label>
              <input required type="text" className="lab-input w-full" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">SKU</label>
              <input required type="text" className="lab-input w-full" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Device</label>
              <select required className="lab-input w-full bg-bg" value={formData.deviceId} onChange={e => setFormData({...formData, deviceId: e.target.value})}>
                <option value="">Select Device</option>
                {devices.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Category</label>
              <input required type="text" className="lab-input w-full" placeholder="e.g. Screens, Batteries" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Price ($)</label>
              <input required type="number" step="0.01" min="0" className="lab-input w-full" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-text-subtle mb-1">Stock</label>
              <input required type="number" min="0" className="lab-input w-full" value={formData.stock} onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-text-subtle mb-1">Image URL (optional)</label>
              <input type="url" className="lab-input w-full" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
            </div>
          </div>
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="divide-y divide-border">
        {parts.map(part => {
          const device = devices.find(d => d.id === part.device_id);
          return (
            <div key={part.id} className="py-4 flex items-center justify-between">
              <div>
                <div className="font-bold text-text-primary">{part.name}</div>
                <div className="text-xs text-text-subtle">SKU: {part.sku} • Device: {device?.name || 'Unknown'} • Price: ${part.price} • Stock: {part.stock}</div>
              </div>
              {!isTechnician && (
                <Button variant="outline" size="icon" className="text-danger hover:bg-danger/10" onClick={() => onDelete(part.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          );
        })}
        {parts.length === 0 && <div className="py-8 text-center text-text-muted">No parts found.</div>}
      </div>
    </div>
  );
}
