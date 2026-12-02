import { useState, useEffect } from 'react';
import { 
  Shield, 
  HardHat, 
  Footprints, 
  Sword, 
  Sparkles, 
  Flame, 
  Hand,
  X,
  Check,
  Plus,
  ArrowLeft,
  Scale,
  AlertTriangle,
  Trash2
} from 'lucide-react';
import { supabase } from '../../../services/supabaseClient';

export default function EquipmentTab({ character, characterId, onCharacterUpdate }) {
  const targetId = characterId || character?.id;

<<<<<<< HEAD
// Etiquetas en ES: solo se muestran en la UI, nunca se guardan
const SLOT_LABELS = {
  main_weapon: 'Arma principal',
  off_hand: 'Arma secundaria',
  armor: 'Armadura',
  shield: 'Escudo',
  accessory_1: 'Accesorio 1',
  accessory_2: 'Accesorio 2',
};

export function EquipmentTab({ character, _onCharacterUpdate, readOnly = false }) {
  const [equipment, setEquipment] = useState([]);
  const [inventory, setInventory] = useState([]);
=======
  const [activeSlot, setActiveSlot] = useState(null);
  const [openDropdownSlot, setOpenDropdownSlot] = useState(null);
  const [catalog, setCatalog] = useState([]);
>>>>>>> feature/inventario
  const [loading, setLoading] = useState(true);

  const [creatingForSlot, setCreatingForSlot] = useState(null);
  const [newItemForm, setNewItemForm] = useState({ nombre: '', efecto: '', peso: '' });

  const [equippedItems, setEquippedItems] = useState({
    armadura: null,
    cabeza: null,
    guantes: null,
    calzado: null,
    anillo1: null,
    anillo2: null,
    tatuaje1: null,
    tatuaje2: null,
  });

  const [equipmentRowIds, setEquipmentRowIds] = useState({});
  const [weaponSlots, setWeaponSlots] = useState([]); // [{ id, slotKey, displayName, peso, baseId }]
  const [totalWeight, setTotalWeight] = useState(0);

  const strengthScore = Number(character?.fuerza_base ?? 10);
  const maxCapacity = strengthScore * 15;

  useEffect(() => {
    if (targetId) {
      fetchInitialData();
    }
  }, [targetId]);

  // Carga inicial (solo la primera vez que se monta la pestaña)
  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const { data: baseData } = await supabase.from('equipment_base').select('*');
      setCatalog(baseData || []);

      const { data: equipData } = await supabase
        .from('character_equipment')
        .select('*')
        .eq('character_id', targetId);

      if (equipData) {
        const newEquipped = {
          armadura: null, cabeza: null, guantes: null, calzado: null,
          anillo1: null, anillo2: null, tatuaje1: null, tatuaje2: null,
        };
        const newRowIds = {};
        const loadedWeapons = [];
        let calculatedWeight = 0;

        equipData.forEach((row) => {
          const slotKey = row.slot;
          const baseObj = (baseData || []).find(b => b.id === row.equipment_base_id);
          const displayName = row.nombre_objeto || baseObj?.nombre || null;
          const itemPeso = baseObj?.peso ? Number(baseObj.peso) : 0;

          calculatedWeight += itemPeso;

          if (slotKey && slotKey.startsWith('arma_')) {
            loadedWeapons.push({
              id: row.id,
              slotKey: slotKey,
              displayName: displayName !== 'Vacío' ? displayName : null,
              peso: itemPeso,
              baseId: row.equipment_base_id
            });
          } else if (slotKey && newEquipped.hasOwnProperty(slotKey)) {
            newEquipped[slotKey] = displayName !== 'Vacío' ? displayName : null;
            newRowIds[slotKey] = row.id;
          }
        });

        setEquippedItems(newEquipped);
        setEquipmentRowIds(newRowIds);
        setWeaponSlots(loadedWeapons);
        setTotalWeight(calculatedWeight);
      }
    } catch (err) {
      console.error('Error al cargar equipamiento inicial:', err);
    } finally {
      setLoading(false);
<<<<<<< HEAD
    })();

    return () => {
      cancelled = true;
    };
  }, [character?.id]);

  const rowForSlot = (slot) => equipment.find((row) => row.slot === slot) || null;

  const handleEquip = async (slot, itemId) => {
    if (readOnly) return;
    if (!itemId) return;

    const item = inventory.find((row) => row.id === itemId);
    if (!item) return;

    // Un solo objeto por ranura: regla aplicada en app, sin constraint en BD
    if (rowForSlot(slot)) return;

    setSavingSlot(slot);
    // equipment_base_id se omite a proposito: queda en null (sin catalogo sembrado)
    const { data, error } = await supabase
      .from('character_equipment')
      .insert({ character_id: character.id, slot, nombre_objeto: item.nombre })
      .select();

    if (error) {
      console.error('Error al equipar el objeto:', error);
    } else if (data && data[0]) {
      setEquipment((prev) => [...prev, data[0]]);
=======
>>>>>>> feature/inventario
    }
  };

<<<<<<< HEAD
  const handleUnequip = async (slot) => {
    if (readOnly) return;
    const row = rowForSlot(slot);
    if (!row) return;
=======
  const slotTypeMap = {
    armadura: 'pecho',
    cabeza: 'cabeza',
    guantes: 'guantes',
    calzado: 'calzado',
    anillo1: 'anillo',
    anillo2: 'anillo',
    tatuaje1: 'tatuaje',
    tatuaje2: 'tatuaje',
  };
>>>>>>> feature/inventario

  const getFilteredCatalogForSlot = (slotKey) => {
    const targetType = slotKey.startsWith('arma_') ? 'arma' : slotTypeMap[slotKey];
    return catalog.filter((item) => item.tipo === targetType);
  };

  // Recalcular peso total basado en el estado actual de la interfaz
  const recalculateTotalWeight = (newEquipped, newWeapons) => {
    let weight = 0;
    
    // Sumar peso de slots fijos del cuerpo
    Object.keys(newEquipped).forEach(slot => {
      const itemName = newEquipped[slot];
      if (itemName) {
        const itemObj = catalog.find(b => b.nombre === itemName);
        if (itemObj && itemObj.peso) weight += Number(itemObj.peso);
      }
    });

    // Sumar peso de las armas
    newWeapons.forEach(w => {
      if (w.peso) weight += Number(w.peso);
    });

    setTotalWeight(weight);
  };

  const handleSelectEquip = async (slotKey, itemObj) => {
    setOpenDropdownSlot(null);
    setCreatingForSlot(null);

    const isWeapon = slotKey.startsWith('arma_');
    const itemPeso = itemObj.peso ? Number(itemObj.peso) : 0;

    // Actualización optimista local inmediata
    if (isWeapon) {
      const updatedWeapons = weaponSlots.map(w => 
        w.slotKey === slotKey ? { ...w, displayName: itemObj.nombre, peso: itemPeso, baseId: itemObj.id } : w
      );
      setWeaponSlots(updatedWeapons);
      recalculateTotalWeight(equippedItems, updatedWeapons);
    } else {
      const updatedEquipped = { ...equippedItems, [slotKey]: itemObj.nombre };
      setEquippedItems(updatedEquipped);
      recalculateTotalWeight(updatedEquipped, weaponSlots);
    }

    try {
      const existingWeapon = weaponSlots.find(w => w.slotKey === slotKey);
      const existingRowId = existingWeapon ? existingWeapon.id : equipmentRowIds[slotKey];

      const payloadData = {
        character_id: targetId,
        slot: slotKey,
        equipment_base_id: itemObj.id,
        nombre_objeto: itemObj.nombre,
        efecto: itemObj.propiedades || ''
      };

      if (existingRowId) {
        await supabase.from('character_equipment').update(payloadData).eq('id', existingRowId);
      } else {
        const { data } = await supabase.from('character_equipment').insert([payloadData]).select().single();
        if (data && !isWeapon) {
          setEquipmentRowIds(prev => ({ ...prev, [slotKey]: data.id }));
        }
      }

      if (onCharacterUpdate) onCharacterUpdate();
    } catch (err) {
      console.error('Error al guardar equipamiento en BD:', err);
    }
  };

  const handleUnequip = async (slotKey, e) => {
    e.stopPropagation();
    setOpenDropdownSlot(null);
    setCreatingForSlot(null);

    const isWeapon = slotKey.startsWith('arma_');

    // Actualización local inmediata
    if (isWeapon) {
      const updatedWeapons = weaponSlots.map(w => 
        w.slotKey === slotKey ? { ...w, displayName: null, peso: 0, baseId: null } : w
      );
      setWeaponSlots(updatedWeapons);
      recalculateTotalWeight(equippedItems, updatedWeapons);
    } else {
      const updatedEquipped = { ...equippedItems, [slotKey]: null };
      setEquippedItems(updatedEquipped);
      recalculateTotalWeight(updatedEquipped, weaponSlots);
    }

    const targetWeapon = weaponSlots.find(w => w.slotKey === slotKey);
    const existingRowId = targetWeapon ? targetWeapon.id : equipmentRowIds[slotKey];

    if (existingRowId) {
      try {
        await supabase.from('character_equipment').update({ equipment_base_id: null, nombre_objeto: 'Vacío', efecto: '' }).eq('id', existingRowId);
        if (onCharacterUpdate) onCharacterUpdate();
      } catch (err) {
        console.error('Error al desequipar en BD:', err);
      }
    }
  };

  const handleAddWeaponSlot = async () => {
    const newSlotKey = `arma_${crypto.randomUUID()}`;
    const newWeaponObj = { id: 'temp_' + Date.now(), slotKey: newSlotKey, displayName: null, peso: 0, baseId: null };
    
    // Actualización local instantánea
    const updatedWeapons = [...weaponSlots, newWeaponObj];
    setWeaponSlots(updatedWeapons);

    try {
      const { data, error } = await supabase
        .from('character_equipment')
        .insert([{
          character_id: targetId,
          slot: newSlotKey,
          nombre_objeto: 'Vacío',
          efecto: ''
        }])
        .select()
        .single();

      if (!error && data) {
        // Reemplazar ID temporal con el ID real de la BD
        setWeaponSlots(prev => prev.map(w => w.slotKey === newSlotKey ? { ...w, id: data.id } : w));
      }
    } catch (err) {
      console.error('Error al agregar slot de arma:', err);
    }
  };

  const handleDeleteWeaponSlot = async (slotKey, e) => {
    e.stopPropagation();
    const targetWeapon = weaponSlots.find(w => w.slotKey === slotKey);
    if (!targetWeapon) return;

    // Actualización local instantánea (desaparece de pantalla de golpe)
    const updatedWeapons = weaponSlots.filter(w => w.slotKey !== slotKey);
    setWeaponSlots(updatedWeapons);
    recalculateTotalWeight(equippedItems, updatedWeapons);

    try {
      await supabase.from('character_equipment').delete().eq('id', targetWeapon.id);
      if (onCharacterUpdate) onCharacterUpdate();
    } catch (err) {
      console.error('Error al eliminar slot de arma en BD:', err);
    }
  };

  const handleSaveNewItem = async (slotKey, e) => {
    e.preventDefault();
    if (!newItemForm.nombre.trim()) return;

    const targetType = slotKey.startsWith('arma_') ? 'arma' : slotTypeMap[slotKey];

    try {
      const basePayload = {
        id: crypto.randomUUID(),
        nombre: newItemForm.nombre.trim(),
        tipo: targetType,
        categoria: 'equipo',
        propiedades: newItemForm.efecto.trim() || '',
        peso: newItemForm.peso === '' ? 0 : parseFloat(newItemForm.peso)
      };

      const { data: newBase, error: baseErr } = await supabase
        .from('equipment_base')
        .insert([basePayload])
        .select()
        .single();

      if (baseErr) {
        alert(`Error al guardar: ${baseErr.message}`);
        return;
      }

      // Añadir al catálogo local para que esté disponible de inmediato
      setCatalog(prev => [...prev, newBase]);
      setNewItemForm({ nombre: '', efecto: '', peso: '' });
      setCreatingForSlot(null);

      // Equipar automáticamente el nuevo objeto creado
      await handleSelectEquip(slotKey, newBase);
    } catch (err) {
      console.error('Error al crear objeto procedural:', err);
    }
  };

  const getHighlightClass = (slots) => {
    const active = openDropdownSlot || activeSlot;
    const isHighlighted = Array.isArray(slots) ? slots.includes(active) : active === slots;
    return isHighlighted 
      ? 'fill-ink-50 stroke-ink-50 drop-shadow-[0_0_12px_rgba(255,255,255,0.8)] transition-all duration-300' 
      : 'fill-ink-900 stroke-ink-700 transition-all duration-300';
  };

  const isOverencumbered = totalWeight > maxCapacity;
  const weightPercentage = Math.min(Math.round((totalWeight / maxCapacity) * 100), 100);

  const renderSlot = (label, key, icon, align = 'left', isWeapon = false, onDelete = null) => {
    const item = isWeapon 
      ? weaponSlots.find(w => w.slotKey === key)?.displayName 
      : equippedItems[key];

    const isHovered = activeSlot === key;
    const isOpen = openDropdownSlot === key;
    const isCreating = creatingForSlot === key;
    const availableItems = isOpen ? getFilteredCatalogForSlot(key) : [];

    return (
      <div 
        className={`relative flex flex-col gap-1 ${align === 'right' ? 'items-end text-right' : align === 'center' ? 'items-center text-center' : 'items-start text-left'}`}
        onMouseEnter={() => setActiveSlot(key)}
        onMouseLeave={() => setActiveSlot(null)}
      >
        <div className="flex justify-between items-center w-full">
          <span className={`text-[10px] font-mono uppercase tracking-wider transition-colors ${isHovered || isOpen || isCreating ? 'text-ink-50 font-bold' : 'text-ink-400'}`}>
            {label}
          </span>
          {isWeapon && onDelete && (
            <button 
              onClick={(e) => onDelete(key, e)} 
              className="text-ink-500 hover:text-red-400 p-0.5 transition-colors cursor-pointer" 
              title="Eliminar ranura de arma"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>

        <div 
          onClick={() => {
            if (isOpen || isCreating) {
              setOpenDropdownSlot(null);
              setCreatingForSlot(null);
            } else {
              setOpenDropdownSlot(key);
              setCreatingForSlot(null);
            }
          }}
          className={`w-48 bg-ink-900 border p-2.5 rounded-control flex items-center gap-3 transition-all cursor-pointer group ${
            isOpen || isCreating || isHovered ? 'border-ink-50 bg-ink-800 shadow-[0_0_15px_rgba(255,255,255,0.1)]' : 'border-ink-700 hover:border-ink-400'
          }`}
        >
          <div className={`p-2 border rounded-control transition-colors ${isOpen || isCreating || isHovered ? 'bg-ink-50 text-ink-950 border-ink-50' : 'bg-ink-800 border-ink-700 text-ink-400 group-hover:text-ink-50'}`}>
            {icon}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className={`text-xs font-bold truncate ${item ? 'text-ink-50' : 'text-ink-400 italic'}`}>
              {item || 'Vacío'}
            </p>
          </div>
          {item && (
            <button onClick={(e) => handleUnequip(key, e)} className="text-ink-400 hover:text-red-400 p-1 cursor-pointer" title="Desequipar">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {(isOpen || isCreating) && (
          <div className="absolute top-full mt-2 w-64 bg-ink-900 border border-ink-600 rounded-control shadow-2xl z-50 overflow-hidden">
            
            {isOpen && !isCreating && (
              <>
                <div className="p-2 border-b border-ink-800 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-ink-400 uppercase tracking-wider">SELECCIONAR {label}</span>
                </div>

                <button
                  onClick={() => {
                    setOpenDropdownSlot(null);
                    setCreatingForSlot(key);
                    setNewItemForm({ nombre: '', efecto: '', peso: '' });
                  }}
                  className="w-full text-left px-3 py-2.5 text-xs text-ink-50 bg-ink-800/80 hover:bg-ink-800 border-b border-ink-800 font-mono flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-ink-50" />
                  <span>Crear objeto nuevo...</span>
                </button>

                <div className="max-h-56 overflow-y-auto">
                  {availableItems.length === 0 ? (
                    <div className="p-3 text-xs text-ink-500 italic text-center">No hay objetos previos de este tipo.</div>
                  ) : (
                    availableItems.map((catItem) => {
                      const isSelected = item === catItem.nombre;
                      const efectoText = catItem.propiedades; 
                      const pesoVal = catItem.peso ? `${catItem.peso} lb` : '0 lb';
                      return (
                        <button
                          key={catItem.id}
                          onClick={() => handleSelectEquip(key, catItem)}
                          className={`w-full text-left px-3 py-2 text-xs transition-colors flex items-center justify-between border-b border-ink-800/40 last:border-0 cursor-pointer ${
                            isSelected ? 'bg-ink-800 text-ink-50 font-bold border-l-2 border-l-ink-50' : 'text-ink-100 hover:bg-ink-800 hover:text-ink-50'
                          }`}
                        >
                          <div className="truncate pr-2 flex-1">
                            <div className="flex justify-between items-center">
                              <p className="font-bold">{catItem.nombre}</p>
                              <span className="text-[10px] font-mono text-ink-400">{pesoVal}</span>
                            </div>
                            {efectoText && <p className="text-[10px] text-ink-400 truncate">{efectoText}</p>}
                          </div>
                          {isSelected && <Check className="w-3 h-3 text-ink-50 shrink-0 ml-2" />}
                        </button>
                      );
                    })
                  )}
                </div>
              </>
            )}

            {isCreating && (
              <form onSubmit={(e) => handleSaveNewItem(key, e)} className="p-3 flex flex-col gap-3">
                <div className="flex justify-between items-center border-b border-ink-800 pb-1.5">
                  <span className="text-[10px] font-mono text-ink-400 uppercase tracking-wider">NUEVO: {label}</span>
                  <button 
                    type="button" 
                    onClick={() => { setCreatingForSlot(null); setOpenDropdownSlot(key); }}
                    className="text-ink-400 hover:text-ink-50 flex items-center gap-1 text-[10px] font-mono cursor-pointer"
                  >
                    <ArrowLeft className="w-3 h-3" /> Volver
                  </button>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-ink-300">Nombre del objeto</label>
                  <input 
                    type="text"
                    required
                    placeholder="Ej: Espada Larga"
                    value={newItemForm.nombre}
                    onChange={(e) => setNewItemForm({ ...newItemForm, nombre: e.target.value })}
                    className="bg-ink-950 border border-ink-700 rounded-control px-2.5 py-1.5 text-xs text-ink-50 focus:border-ink-50 outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-ink-300">Peso (libras / lb)</label>
                  <div className="relative flex items-center">
                    <input 
                      type="number"
                      step="0.1"
                      min="0"
                      placeholder="Ej: 3"
                      value={newItemForm.peso}
                      onChange={(e) => setNewItemForm({ ...newItemForm, peso: e.target.value })}
                      className="w-full bg-ink-950 border border-ink-700 rounded-control px-2.5 py-1.5 text-xs text-ink-50 focus:border-ink-50 outline-none pr-8"
                    />
                    <Scale className="w-3.5 h-3.5 text-ink-500 absolute right-2.5 pointer-events-none" />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-ink-300">Descripción / Efecto</label>
                  <textarea 
                    rows="2"
                    placeholder="Ej: 1d8 cortante, versátil"
                    value={newItemForm.efecto}
                    onChange={(e) => setNewItemForm({ ...newItemForm, efecto: e.target.value })}
                    className="bg-ink-950 border border-ink-700 rounded-control px-2.5 py-1.5 text-xs text-ink-50 focus:border-ink-50 outline-none resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-ink-50 text-ink-950 font-bold text-xs py-2 rounded-control hover:bg-white transition-colors cursor-pointer mt-1 flex items-center justify-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" /> Guardar y Equipar
                </button>
              </form>
            )}

          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return <div className="text-center p-8 text-xs font-mono text-ink-400">Cargando equipamiento...</div>;
  }

  return (
    <div className="w-full max-w-4xl bg-ink-950 text-ink-50 p-6 border border-ink-700 rounded-control flex flex-col gap-6">
      
      {/* Panel de Capacidad de Carga */}
      <div className="bg-ink-900 border border-ink-700 rounded-control p-4 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-ink-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-ink-300">Capacidad de Carga</span>
          </div>
          <div className="text-xs font-mono">
            <span className={`font-bold ${isOverencumbered ? 'text-red-400' : 'text-ink-50'}`}>{totalWeight} lb</span>
            <span className="text-ink-400"> / {maxCapacity} lb máx</span>
            <span className="text-[10px] text-ink-500 ml-2">(Fuerza: {strengthScore})</span>
          </div>
        </div>

        <div className="w-full bg-ink-950 h-2 rounded-full overflow-hidden border border-ink-800 relative">
          <div 
            className={`h-full transition-all duration-300 ${isOverencumbered ? 'bg-red-500' : weightPercentage > 80 ? 'bg-yellow-500' : 'bg-ink-50'}`}
            style={{ width: `${weightPercentage}%` }}
          />
        </div>

        {isOverencumbered && (
          <div className="flex items-center gap-1.5 text-red-400 text-[10px] font-mono mt-0.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>¡Atención! El personaje está sobrecargado.</span>
          </div>
        )}
      </div>

<<<<<<< HEAD
                {row ? (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-ink-50 truncate">
                      {row.nombre_objeto}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUnequip(slot)}
                      disabled={busy || readOnly}
                      className="shrink-0 px-3 py-2 bg-ink-800 hover:bg-signal-600 border border-ink-700 hover:border-signal-600 text-ink-200 hover:text-ink-50 text-xs font-bold rounded-control transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {busy ? '...' : 'Desequipar'}
                    </button>
                  </div>
                ) : (
                  <select
                    value=""
                    onChange={(event) => handleEquip(slot, event.target.value)}
                    disabled={busy || readOnly || inventory.length === 0}
                    className="w-full bg-ink-800 border border-ink-700 text-ink-50 font-medium text-sm rounded-control p-3 focus:outline-none focus:border-ink-400 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">
                      {inventory.length === 0 ? 'Sin objetos para equipar' : 'Equipar un objeto...'}
                    </option>
                    {inventory.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.nombre}
                      </option>
                    ))}
                  </select>
=======
      <div>
        <div className="flex justify-center mb-8">
          {renderSlot('Armadura', 'armadura', <Shield className="w-4 h-4" />, 'center')}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="flex flex-col gap-6 items-center md:items-end">
            {renderSlot('Guantes', 'guantes', <Hand className="w-4 h-4" />, 'right')}
            {renderSlot('Zapatos / Botas', 'calzado', <Footprints className="w-4 h-4" />, 'right')}
            {renderSlot('Tatuajes', 'tatuaje1', <Flame className="w-4 h-4" />, 'right')}
            {renderSlot('Tatuaje Secundario', 'tatuaje2', <Flame className="w-4 h-4" />, 'right')}
          </div>

          <div className="flex justify-center items-center py-4 relative">
            <svg viewBox="0 0 200 400" className="w-48 h-96 text-ink-800" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="100" cy="50" r="30" className={getHighlightClass('cabeza')} />
              <rect x="92" y="78" width="16" height="15" className="fill-ink-900 stroke-ink-700" />
              <path d="M 60 93 L 140 93 L 125 220 L 75 220 Z" className={getHighlightClass('armadura')} />
              <path d="M 58 95 L 30 180 L 45 190 L 70 110 Z" className="fill-ink-900 stroke-ink-700" />
              <path d="M 142 95 L 170 180 L 155 190 L 130 110 Z" className="fill-ink-900 stroke-ink-700" />
              <circle cx="35" cy="195" r="10" className={getHighlightClass(['guantes', 'anillo1'])} />
              <circle cx="165" cy="195" r="10" className={getHighlightClass(['guantes', 'anillo2'])} />
              <path d="M 77 220 L 68 350 L 90 350 L 97 220 Z" className="fill-ink-900 stroke-ink-700" />
              <path d="M 123 220 L 132 350 L 110 350 L 103 220 Z" className="fill-ink-900 stroke-ink-700" />
              <path d="M 60 350 L 90 350 L 90 365 L 55 365 Z" className={getHighlightClass('calzado')} />
              <path d="M 110 350 L 140 350 L 145 365 L 110 365 Z" className={getHighlightClass('calzado')} />
            </svg>
          </div>

          <div className="flex flex-col gap-6 items-center md:items-start">
            {renderSlot('Cabeza', 'cabeza', <HardHat className="w-4 h-4" />, 'left')}
            {renderSlot('Anillo 1', 'anillo1', <Sparkles className="w-4 h-4" />, 'left')}
            {renderSlot('Anillo 2', 'anillo2', <Sparkles className="w-4 h-4" />, 'left')}
          </div>
        </div>

        {/* Sección de Armas Dinámicas */}
        <div className="mt-10 pt-6 border-t border-ink-700 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono font-bold tracking-widest text-ink-300 uppercase">Arsenal / Armas del Personaje</span>
            <button
              onClick={handleAddWeaponSlot}
              className="bg-ink-800 hover:bg-ink-700 border border-ink-600 text-ink-50 font-mono text-xs px-3 py-1.5 rounded-control flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Agregar Arma
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {weaponSlots.map((weapon, index) => (
              <div key={weapon.slotKey} className="flex justify-center">
                {renderSlot(
                  `Arma ${index + 1}`, 
                  weapon.slotKey, 
                  <Sword className="w-4 h-4" />, 
                  'center', 
                  true, 
                  handleDeleteWeaponSlot
>>>>>>> feature/inventario
                )}
              </div>
            ))}
            {weaponSlots.length === 0 && (
              <div className="col-span-full text-center py-6 text-xs text-ink-500 italic font-mono border border-dashed border-ink-800 rounded-control">
                No hay armas añadidas. Haz clic en "Agregar Arma" para equipar tu arsenal.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}