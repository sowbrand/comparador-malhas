
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SupplierList } from './components/SupplierList';
import { SupplierDetail } from './components/SupplierDetail';
import { MeshForm } from './components/MeshForm';
import { ComparisonView } from './components/ComparisonView';
import { SupplierManager } from './components/SupplierManager';
import { PriceListImporter } from './components/PriceListImporter';
import { ConsolidatedPriceImporter } from './components/ConsolidatedPriceImporter';
import { PriceUpdateImporter } from './components/PriceUpdateImporter';
import { BatchImporter } from './components/BatchImporter';
import { Mesh, Supplier, View } from './types';
// Fix: Corrected typo in INITIAL_SUPPLIERS import.
import { INITIAL_SUPPLIERS, INITIAL_MESHES } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<View>('suppliers_list');
  const [meshes, setMeshes] = useState<Mesh[]>(INITIAL_MESHES);
  // Fix: Corrected typo in INITIAL_SUPPLIERS usage.
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [editingMesh, setEditingMesh] = useState<Mesh | null>(null);
  const [comparisonMeshes, setComparisonMeshes] = useState<Mesh[]>([]);
  const [selectedSupplierId, setSelectedSupplierId] = useState<number | null>(null);

  const handleAddMesh = (newMesh: Mesh) => {
    setMeshes(prev => [...prev, { ...newMesh, id: Date.now() }]);
    setView(selectedSupplierId ? 'supplier_detail' : 'suppliers_list');
  };

  const handleUpdateMesh = (updatedMesh: Mesh) => {
    setMeshes(prev => prev.map(m => m.id === updatedMesh.id ? updatedMesh : m));
    setEditingMesh(null);
    setView(selectedSupplierId ? 'supplier_detail' : 'suppliers_list');
  };

  const handleEditMesh = useCallback((mesh: Mesh) => {
    setSelectedSupplierId(mesh.supplierId);
    setEditingMesh(mesh);
    setView('add_edit_mesh');
  }, []);
  
  const handleAddNewMeshForSupplier = useCallback((supplierId: number) => {
      setSelectedSupplierId(supplierId);
      setEditingMesh(null);
      setView('add_edit_mesh');
  }, []);

  const handleStartComparison = useCallback((meshToCompare: Mesh) => {
    setComparisonMeshes([meshToCompare]);
    setView('comparison');
  }, []);

  const handleNavigate = (targetView: View) => {
    setEditingMesh(null);
    if (targetView !== 'supplier_detail' && targetView !== 'price_list_import' && targetView !== 'add_edit_mesh' && targetView !== 'consolidated_price_import' && targetView !== 'price_update_import' && targetView !== 'batch_import') {
        setSelectedSupplierId(null);
    }
    setView(targetView);
  };
  
  const handleSelectSupplier = useCallback((supplierId: number) => {
      setSelectedSupplierId(supplierId);
      setView('supplier_detail');
  }, []);

  const handleImportPriceList = useCallback((supplierId: number) => {
    setSelectedSupplierId(supplierId);
    setView('price_list_import');
  }, []);

  const handleImportConsolidatedPriceList = useCallback((supplierId: number) => {
    setSelectedSupplierId(supplierId);
    setView('consolidated_price_import');
  }, []);

  const handlePriceUpdateImport = useCallback((supplierId: number) => {
    setSelectedSupplierId(supplierId);
    setView('price_update_import');
  }, []);

  const handleBatchImport = useCallback((supplierId: number) => {
    setSelectedSupplierId(supplierId);
    setView('batch_import');
  }, []);
  
  const renderView = () => {
    const supplier = suppliers.find(s => s.id === selectedSupplierId);

    switch (view) {
      case 'suppliers_list':
        return <SupplierList suppliers={suppliers} onSelectSupplier={handleSelectSupplier} setView={setView} />;
      case 'supplier_detail':
        if (!supplier) {
            setView('suppliers_list');
            return null;
        }
        return <SupplierDetail 
                    supplier={supplier}
                    meshes={meshes.filter(m => m.supplierId === selectedSupplierId)}
                    onEditMesh={handleEditMesh}
                    onStartComparison={handleStartComparison}
                    onAddNewMesh={() => handleAddNewMeshForSupplier(supplier.id)}
                    onImportPriceList={() => handleImportPriceList(supplier.id)}
                    onImportConsolidatedPriceList={() => handleImportConsolidatedPriceList(supplier.id)}
                    onPriceUpdateImport={() => handlePriceUpdateImport(supplier.id)}
                    onBatchImport={() => handleBatchImport(supplier.id)}
                />;
      case 'add_edit_mesh':
        return <MeshForm 
                  onSubmit={editingMesh ? handleUpdateMesh : handleAddMesh} 
                  suppliers={suppliers} 
                  initialData={editingMesh}
                  preselectedSupplierId={selectedSupplierId}
                  onCancel={() => setView(selectedSupplierId ? 'supplier_detail' : 'suppliers_list')}
                />;
      case 'comparison':
        return <ComparisonView allMeshes={meshes} initialMeshes={comparisonMeshes} suppliers={suppliers} />;
      case 'suppliers':
        return <SupplierManager suppliers={suppliers} setSuppliers={setSuppliers} />;
      case 'price_list_import':
        if (!supplier) {
            setView('suppliers_list');
            return null;
        }
        return <PriceListImporter 
                  supplier={supplier}
                  allMeshes={meshes}
                  setMeshes={setMeshes}
                  onClose={() => setView('supplier_detail')}
                />;
      case 'consolidated_price_import':
        if (!supplier) {
            setView('suppliers_list');
            return null;
        }
        return <ConsolidatedPriceImporter 
                  supplier={supplier}
                  allMeshes={meshes}
                  setMeshes={setMeshes}
                  onClose={() => setView('supplier_detail')}
                />;
      case 'price_update_import':
        if (!supplier) {
            setView('suppliers_list');
            return null;
        }
        return <PriceUpdateImporter
                  supplier={supplier}
                  allMeshes={meshes}
                  setMeshes={setMeshes}
                  onClose={() => setView('supplier_detail')}
                />;
      case 'batch_import':
        if (!supplier) {
            setView('suppliers_list');
            return null;
        }
        return <BatchImporter
                  supplier={supplier}
                  allMeshes={meshes}
                  setMeshes={setMeshes}
                  onClose={() => setView('supplier_detail')}
                />;
      default:
        return <SupplierList suppliers={suppliers} onSelectSupplier={handleSelectSupplier} setView={setView} />;
    }
  };

  return (
    <div className="bg-white min-h-screen text-[#545454]">
      <Header setView={handleNavigate} />
      <main className="p-4 sm:p-6 md:p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
