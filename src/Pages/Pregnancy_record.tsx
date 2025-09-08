import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X, FileText, Baby } from 'lucide-react';
import Sidebar from '../Components/Sidebar';
import Navbar from '../Components/Navbar';

const Pregnancy_record = () => {
  const [activeTab, setActiveTab] = useState('Record Of Child Growth And Development');
  const [activeDropdown, setActiveDropdown] = useState('Child Growth');
  const [expandedMenu, setExpandedMenu] = useState('Record of Child Growth and Development');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState('mother');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [obstetricData, setObstetricData] = useState({
    totalPregnancies: 3,
    totalBirths: 2,
    spontaneousAbortions: 1,
    inducedAbortions: 0
  });

  // Sample data for the table
  const [pregnancies, setPregnancies] = useState([
    {
      id: 1,
      date: '2020-05-15',
      place: 'Hospital',
      problems: 'Gestational diabetes',
      gestationalAge: '39 weeks',
      deliveryMode: 'Vaginal',
      outcome: 'Live birth',
      complications: 'None',
      sex: 'Female',
      weight: '3.2',
      health: 'Healthy'
    },
    {
      id: 2,
      date: '2022-08-22',
      place: 'Hospital',
      problems: 'Hypertension',
      gestationalAge: '37 weeks',
      deliveryMode: 'Cesarean',
      outcome: 'Live birth',
      complications: 'Bleeding',
      sex: 'Male',
      weight: '2.8',
      health: 'Healthy'
    }
  ]);

  const [newRecord, setNewRecord] = useState({
    date: '',
    place: 'Hospital',
    problems: '',
    gestationalAge: '',
    deliveryMode: 'Vaginal',
    outcome: 'Live birth',
    complications: '',
    sex: 'Female',
    weight: '',
    health: 'Healthy'
  });

  // Options for dropdowns
  const placeOptions = ['Hospital', 'Home', 'Clinic', 'Birth Center', 'Other'];
  const deliveryModeOptions = ['Vaginal', 'Cesarean', 'Forceps', 'Vacuum', 'VBAC'];
  const outcomeOptions = ['Live birth', 'Stillbirth', 'Miscarriage', 'Ectopic'];
  const healthOptions = ['Healthy', 'With illness', 'Chronic condition', 'Deceased'];
  const sexOptions = ['Male', 'Female', 'Bisexual'];

  const handleAddRecord = () => {
    if (newRecord.date && newRecord.weight) {
      const record = {
        ...newRecord,
        id: Math.max(...pregnancies.map(p => p.id), 0) + 1
      };
      setPregnancies([...pregnancies, record]);
      setNewRecord({
        date: '',
        place: 'Hospital',
        problems: '',
        gestationalAge: '',
        deliveryMode: 'Vaginal',
        outcome: 'Live birth',
        complications: '',
        sex: 'Female',
        weight: '',
        health: 'Healthy'
      });
      setIsAddingNew(false);
    }
  };

  const handleUpdateRecord = (id, field, value) => {
    setPregnancies(pregnancies.map(preg => 
      preg.id === id ? { ...preg, [field]: value } : preg
    ));
  };

  const handleDeleteRecord = (id) => {
    setPregnancies(pregnancies.filter(preg => preg.id !== id));
  };

  const handleObstetricDataChange = (field, value) => {
    setObstetricData(prev => ({ ...prev, [field]: parseInt(value) || 0 }));
  };

  return (
    <div className='indigo-50 to-purple-50'> 

      {/* Header */}
      <div className='ml-80 pt-16 p-6'>
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Baby className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className='text-gray-800 text-3xl font-bold'>Obstetric History</h2>
              <p className='text-gray-500 text-sm'>Complete pregnancy and delivery records</p>
            </div>
          </div>
          
          {/* Summary Statistics */}
          <div className="grid grid-cols-4 gap-4 mt-6">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <label className="block text-blue-700 text-sm font-medium mb-2">Total Pregnancies</label>
              <input 
                type="number" 
                value={obstetricData.totalPregnancies}
                onChange={(e) => handleObstetricDataChange('totalPregnancies', e.target.value)}
                className="w-full p-2 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <label className="block text-green-700 text-sm font-medium mb-2">Live Births</label>
              <input 
                type="number" 
                value={obstetricData.totalBirths}
                onChange={(e) => handleObstetricDataChange('totalBirths', e.target.value)}
                className="w-full p-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <label className="block text-orange-700 text-sm font-medium mb-2">Spontaneous Abortions</label>
              <input 
                type="number" 
                value={obstetricData.spontaneousAbortions}
                onChange={(e) => handleObstetricDataChange('spontaneousAbortions', e.target.value)}
                className="w-full p-2 border border-orange-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <label className="block text-red-700 text-sm font-medium mb-2">Induced Abortions</label>
              <input 
                type="number" 
                value={obstetricData.inducedAbortions}
                onChange={(e) => handleObstetricDataChange('inducedAbortions', e.target.value)}
                className="w-full p-2 border border-red-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <Navbar/>

          <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeDropdown={activeDropdown}
        setActiveDropdown={setActiveDropdown}
        expandedMenu={expandedMenu}
        setExpandedMenu={setExpandedMenu}
      />
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-white" />
                <h3 className="text-white text-xl font-semibold">Previous Pregnancies Record</h3>
              </div>
              <button 
                onClick={() => setIsAddingNew(true)}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add New Record
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">No.</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Date of Delivery / Pregnancy Loss</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Place of Birth</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Problems During Pregnancy</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Gestational Age</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Delivery Mode</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Outcome</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Complications</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Sex</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Birth Weight (kg)</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Present Health</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {pregnancies.map((preg, index) => (
                  <tr key={preg.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-4 text-sm font-medium text-gray-900">{index + 1}</td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <input 
                          type="date" 
                          value={preg.date}
                          onChange={(e) => handleUpdateRecord(preg.id, 'date', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        new Date(preg.date).toLocaleDateString()
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <select 
                          value={preg.place}
                          onChange={(e) => handleUpdateRecord(preg.id, 'place', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {placeOptions.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : (
                        preg.place
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <input 
                          type="text" 
                          value={preg.problems}
                          onChange={(e) => handleUpdateRecord(preg.id, 'problems', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        preg.problems || 'None'
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <input 
                          type="text" 
                          value={preg.gestationalAge}
                          onChange={(e) => handleUpdateRecord(preg.id, 'gestationalAge', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        preg.gestationalAge
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <select 
                          value={preg.deliveryMode}
                          onChange={(e) => handleUpdateRecord(preg.id, 'deliveryMode', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {deliveryModeOptions.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : (
                        preg.deliveryMode
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <select 
                          value={preg.outcome}
                          onChange={(e) => handleUpdateRecord(preg.id, 'outcome', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {outcomeOptions.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          preg.outcome === 'Live birth' ? 'bg-green-100 text-green-800' :
                          preg.outcome === 'Stillbirth' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {preg.outcome}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <input 
                          type="text" 
                          value={preg.complications}
                          onChange={(e) => handleUpdateRecord(preg.id, 'complications', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        preg.complications || 'None'
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <select 
                          value={preg.sex}
                          onChange={(e) => handleUpdateRecord(preg.id, 'sex', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {sexOptions.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          preg.sex === 'Male' ? 'bg-blue-100 text-blue-800' :
                          preg.sex === 'Female' ? 'bg-pink-100 text-pink-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {preg.sex}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <input 
                          type="number" 
                          step="0.1"
                          value={preg.weight}
                          onChange={(e) => handleUpdateRecord(preg.id, 'weight', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      ) : (
                        `${preg.weight} kg`
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      {editingId === preg.id ? (
                        <select 
                          value={preg.health}
                          onChange={(e) => handleUpdateRecord(preg.id, 'health', e.target.value)}
                          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {healthOptions.map(option => (
                            <option key={option} value={option}>{option}</option>
                          ))}
                        </select>
                      ) : (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          preg.health === 'Healthy' ? 'bg-green-100 text-green-800' :
                          preg.health === 'Deceased' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {preg.health}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      <div className="flex gap-2">
                        {editingId === preg.id ? (
                          <>
                            <button 
                              onClick={() => setEditingId(null)}
                              className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors"
                            >
                              <Save className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => setEditingId(null)}
                              className="p-1 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button 
                              onClick={() => setEditingId(preg.id)}
                              className="p-1 text-blue-600 hover:bg-blue-100 rounded transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteRecord(preg.id)}
                              className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                
                {/* Add New Record Row */}
                {isAddingNew && (
                  <tr className="bg-blue-50 border-2 border-blue-200">
                    <td className="px-4 py-4 text-sm font-medium text-gray-900">{pregnancies.length + 1}</td>
                    <td className="px-4 py-4">
                      <input 
                        type="date" 
                        value={newRecord.date}
                        onChange={(e) => setNewRecord({...newRecord, date: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </td>
                    <td className="px-4 py-4">
                      <select 
                        value={newRecord.place}
                        onChange={(e) => setNewRecord({...newRecord, place: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {placeOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="text" 
                        value={newRecord.problems}
                        onChange={(e) => setNewRecord({...newRecord, problems: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="None"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="text" 
                        value={newRecord.gestationalAge}
                        onChange={(e) => setNewRecord({...newRecord, gestationalAge: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="39 weeks"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <select 
                        value={newRecord.deliveryMode}
                        onChange={(e) => setNewRecord({...newRecord, deliveryMode: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {deliveryModeOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <select 
                        value={newRecord.outcome}
                        onChange={(e) => setNewRecord({...newRecord, outcome: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {outcomeOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="text" 
                        value={newRecord.complications}
                        onChange={(e) => setNewRecord({...newRecord, complications: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="None"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <select 
                        value={newRecord.sex}
                        onChange={(e) => setNewRecord({...newRecord, sex: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {sexOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <input 
                        type="number" 
                        step="0.1"
                        value={newRecord.weight}
                        onChange={(e) => setNewRecord({...newRecord, weight: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="3.2"
                        required
                      />
                    </td>
                    <td className="px-4 py-4">
                      <select 
                        value={newRecord.health}
                        onChange={(e) => setNewRecord({...newRecord, health: e.target.value})}
                        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {healthOptions.map(option => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button 
                          onClick={handleAddRecord}
                          className="p-1 text-green-600 hover:bg-green-100 rounded transition-colors"
                        >
                          <Save className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setIsAddingNew(false)}
                          className="p-1 text-gray-600 hover:bg-gray-100 rounded transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t">
  <div className="flex justify-between items-center mb-2">
    <p className="text-sm text-gray-600">
      Total records: {pregnancies.length}
    </p>
    <div className="text-sm text-gray-500">
      Last updated: {new Date().toLocaleDateString()}
    </div>
  </div>
  <div className="text-xs text-gray-500 mt-2">
    <p>
      <strong>HC:</strong> Health Centre / <strong>MH:</strong> Maternity Home / <strong>SVD:</strong> Spontaneous Vaginal Delivery / <strong>AVD:</strong> Assisted Vaginal Delivery / <strong>CS:</strong> Cesarean Section
    </p>
    <p className="mt-2">
      <strong>Major Risk Factor</strong>: Circle below with red pen
    </p>
    <ul className="list-disc list-inside mt-2">
      <li>Previous CS</li>
      <li>Grand multiparity</li>
      <li>Previous Post-Partum Hemorrhage</li>
      <li>Previous Induced Hypertension</li>
      <li>Myomectomy</li>
      <li>Sickle cell disease (SS, SC, CC)</li>
      <li>Other (specify): ................................</li>
      
    </ul>
  </div>
</div>
        </div>
      </div>
    </div>
  );
}

export default Pregnancy_record;