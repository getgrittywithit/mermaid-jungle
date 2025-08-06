'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface RepottingEntry {
  id: string;
  plantName: string;
  task: 'propagation' | 'repot' | 'treatment';
  quantityStart?: number;
  quantityFinished?: number;
  soilType: string;
  potType: string;
  potSize: string;
  date: string;
}

export default function RepottingTracker() {
  const [entries, setEntries] = useState<RepottingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  // Load data from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('mermaid-repotting-entries');
    if (saved) {
      setEntries(JSON.parse(saved));
    } else {
      // Default example entry for first-time visitors
      setEntries([
        {
          id: '1',
          plantName: 'Monstera Deliciosa',
          task: 'repot',
          soilType: 'Aroid Mix',
          potType: 'Terra Cotta',
          potSize: '8 inch',
          date: new Date().toISOString().split('T')[0]
        }
      ]);
    }
    setLoading(false);
  }, []);

  // Save to localStorage whenever entries change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('mermaid-repotting-entries', JSON.stringify(entries));
    }
  }, [entries, loading]);

  const [newEntry, setNewEntry] = useState<Partial<RepottingEntry>>({
    plantName: '',
    task: 'repot',
    soilType: '',
    potType: '',
    potSize: '',
    date: new Date().toISOString().split('T')[0]
  });

  const addEntry = () => {
    if (!newEntry.plantName || !newEntry.soilType || !newEntry.potType || !newEntry.potSize) {
      alert('Please fill in all required fields');
      return;
    }

    const entry: RepottingEntry = {
      id: Date.now().toString(),
      plantName: newEntry.plantName!,
      task: newEntry.task as 'propagation' | 'repot' | 'treatment',
      quantityStart: newEntry.quantityStart,
      quantityFinished: newEntry.quantityFinished,
      soilType: newEntry.soilType!,
      potType: newEntry.potType!,
      potSize: newEntry.potSize!,
      date: newEntry.date!
    };

    setEntries([...entries, entry]);
    setNewEntry({
      plantName: '',
      task: 'repot',
      soilType: '',
      potType: '',
      potSize: '',
      date: new Date().toISOString().split('T')[0]
    });

    // Show success message
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const updateEntry = (id: string, field: keyof RepottingEntry, value: string | number) => {
    setEntries(entries.map(entry => 
      entry.id === id ? { ...entry, [field]: value } : entry
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-bounce">🧜‍♀️</div>
          <div className="text-teal-600 text-lg">Loading your aquatic sanctuary...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-16 text-4xl animate-pulse">🌊</div>
        <div className="absolute top-60 right-32 text-3xl animate-bounce">🐠</div>
        <div className="absolute bottom-32 left-1/4 text-5xl animate-pulse">🪸</div>
        <div className="absolute bottom-16 right-16 text-2xl animate-bounce">🐚</div>
        <div className="absolute top-1/3 left-1/2 text-3xl animate-pulse">🌴</div>
      </div>
      
      <div className="container mx-auto px-4 py-8 relative z-10">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-teal-800 mb-4">
            🌊 Repotting Tracker
          </h1>
          <p className="text-lg text-cyan-600 max-w-2xl mx-auto">
            Navigate your aquatic garden like a true mermaid - track every repotting, propagation, and plant care task in your underwater paradise.
          </p>
        </header>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-emerald-100 border border-emerald-300 text-emerald-700 px-4 py-3 rounded-lg text-center animate-bounce">
            🌊 ✨ Plant entry added to your aquatic sanctuary! ✨ 🧜‍♀️
          </div>
        )}

        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-lg border border-teal-100 text-center">
            <div className="text-2xl mb-2">🪴</div>
            <div className="text-lg font-semibold text-teal-800">{entries.length}</div>
            <div className="text-sm text-cyan-600">Total Plants</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-lg border border-teal-100 text-center">
            <div className="text-2xl mb-2">🌱</div>
            <div className="text-lg font-semibold text-teal-800">{entries.filter(e => e.task === 'propagation').length}</div>
            <div className="text-sm text-cyan-600">Propagations</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-lg border border-teal-100 text-center">
            <div className="text-2xl mb-2">🏺</div>
            <div className="text-lg font-semibold text-teal-800">{entries.filter(e => e.task === 'repot').length}</div>
            <div className="text-sm text-cyan-600">Repottings</div>
          </div>
        </div>

        {/* Add New Entry Form */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-teal-100 mb-8 hover:shadow-2xl transition-shadow">
          <h2 className="text-2xl font-semibold text-teal-800 mb-4">🧜‍♀️ Add New Entry</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-teal-700 mb-1">Plant Name *</label>
              <input
                type="text"
                value={newEntry.plantName || ''}
                onChange={(e) => setNewEntry({...newEntry, plantName: e.target.value})}
                className="w-full p-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900 placeholder-gray-400"
                placeholder="e.g., Monstera Deliciosa"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-teal-700 mb-1">Task</label>
              <select
                value={newEntry.task}
                onChange={(e) => setNewEntry({...newEntry, task: e.target.value as 'propagation' | 'repot' | 'treatment'})}
                className="w-full p-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900"
              >
                <option value="repot">Repot</option>
                <option value="propagation">Propagation</option>
                <option value="treatment">Treatment</option>
              </select>
            </div>

            {newEntry.task === 'propagation' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-teal-700 mb-1">Quantity Start</label>
                  <input
                    type="number"
                    value={newEntry.quantityStart || ''}
                    onChange={(e) => setNewEntry({...newEntry, quantityStart: parseInt(e.target.value)})}
                    className="w-full p-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900 placeholder-gray-400"
                    placeholder="How many started"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-teal-700 mb-1">Quantity Finished</label>
                  <input
                    type="number"
                    value={newEntry.quantityFinished || ''}
                    onChange={(e) => setNewEntry({...newEntry, quantityFinished: parseInt(e.target.value)})}
                    className="w-full p-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900 placeholder-gray-400"
                    placeholder="How many successful"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-teal-700 mb-1">Soil Type *</label>
              <select
                value={newEntry.soilType || ''}
                onChange={(e) => setNewEntry({...newEntry, soilType: e.target.value})}
                className="w-full p-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900"
              >
                <option value="">Select soil type...</option>
                <option value="Aroid Mix">Aroid Mix</option>
                <option value="Potting Soil">Regular Potting Soil</option>
                <option value="Cactus Mix">Cactus/Succulent Mix</option>
                <option value="Orchid Bark">Orchid Bark Mix</option>
                <option value="Custom Mix">Custom Mix</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-teal-700 mb-1">Pot Type *</label>
              <select
                value={newEntry.potType || ''}
                onChange={(e) => setNewEntry({...newEntry, potType: e.target.value})}
                className="w-full p-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900"
              >
                <option value="">Select pot type...</option>
                <option value="Terra Cotta">Terra Cotta</option>
                <option value="Ceramic">Ceramic</option>
                <option value="Plastic">Plastic</option>
                <option value="Nursery Pot">Nursery Pot</option>
                <option value="Hanging Basket">Hanging Basket</option>
                <option value="Self-Watering">Self-Watering</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-teal-700 mb-1">Pot Size *</label>
              <input
                type="text"
                value={newEntry.potSize || ''}
                onChange={(e) => setNewEntry({...newEntry, potSize: e.target.value})}
                className="w-full p-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900 placeholder-gray-400"
                placeholder="e.g., 6 inch, 4 inch"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-teal-700 mb-1">Date</label>
              <input
                type="date"
                value={newEntry.date || ''}
                onChange={(e) => setNewEntry({...newEntry, date: e.target.value})}
                className="w-full p-2 border border-teal-200 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-900"
              />
            </div>
          </div>
          
          <button
            onClick={addEntry}
            className="mt-4 bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-md font-semibold transition-colors"
          >
            🌱 Add Entry
          </button>
        </div>

        {/* Entries Table */}
        <div className="bg-white rounded-xl shadow-lg border border-teal-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-teal-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-teal-800">Plant Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-teal-800">Task</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-teal-800">Quantity</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-teal-800">Soil Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-teal-800">Pot Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-teal-800">Pot Size</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-teal-800">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-teal-800">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-teal-100">
                {entries.map((entry, index) => (
                  <tr key={entry.id} className={index % 2 === 0 ? 'bg-white' : 'bg-teal-25'}>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={entry.plantName}
                        onChange={(e) => updateEntry(entry.id, 'plantName', e.target.value)}
                        className="w-full bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-teal-300 rounded px-1 text-gray-900 placeholder-gray-400"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={entry.task}
                        onChange={(e) => updateEntry(entry.id, 'task', e.target.value)}
                        className="w-full bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-teal-300 rounded text-gray-900"
                      >
                        <option value="repot">Repot</option>
                        <option value="propagation">Propagation</option>
                        <option value="treatment">Treatment</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      {entry.task === 'propagation' ? (
                        <div className="text-xs">
                          <div>Start: {entry.quantityStart || 0}</div>
                          <div>Done: {entry.quantityFinished || 0}</div>
                        </div>
                      ) : (
                        <span className="text-gray-400">N/A</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={entry.soilType}
                        onChange={(e) => updateEntry(entry.id, 'soilType', e.target.value)}
                        className="w-full bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-teal-300 rounded px-1 text-gray-900 placeholder-gray-400"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={entry.potType}
                        onChange={(e) => updateEntry(entry.id, 'potType', e.target.value)}
                        className="w-full bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-teal-300 rounded px-1 text-gray-900 placeholder-gray-400"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={entry.potSize}
                        onChange={(e) => updateEntry(entry.id, 'potSize', e.target.value)}
                        className="w-full bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-teal-300 rounded px-1 text-gray-900 placeholder-gray-400"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="date"
                        value={entry.date}
                        onChange={(e) => updateEntry(entry.id, 'date', e.target.value)}
                        className="w-full bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-teal-300 rounded text-gray-900"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => deleteEntry(entry.id)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {entries.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No entries yet. Add your first plant above! 🌱
            </div>
          )}
        </div>

        <div className="text-center mt-8">
          <Link 
            href="/"
            className="inline-block bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
          >
            🧜‍♀️ Back to Jungle
          </Link>
        </div>
      </div>
    </div>
  );
}