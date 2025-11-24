import React, { useState, useEffect } from "react";
import {
  Trophy,
  Save,
  Trash2,
  UserPlus,
  Skull,
  Activity,
  Users,
  Megaphone,
  Monitor,
  RefreshCw,
  Award,
  Table,
  LayoutDashboard,
  Download,
} from "lucide-react";

const App = () => {
  // Estado para los participantes y el formulario
  const [participants, setParticipants] = useState(() => {
    const saved = localStorage.getItem("scaperoom_participants");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState("dashboard"); // 'dashboard' | 'table'

  const [formData, setFormData] = useState({
    name: "",
    innovation: "",
    impact: "",
    teamwork: "",
    communication: "",
    presentation: "",
  });

  const [editingId, setEditingId] = useState(null);

  // Guardar en localStorage cada vez que cambian los participantes
  useEffect(() => {
    localStorage.setItem(
      "scaperoom_participants",
      JSON.stringify(participants)
    );
  }, [participants]);

  // Manejo de inputs
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name !== "name") {
      if (value > 100) return;
    }
    setFormData({ ...formData, [name]: value });
  };

  // Calcular puntaje final ponderado
  const calculateScore = (data) => {
    const innov = Number(data.innovation || 0) * 0.3;
    const impact = Number(data.impact || 0) * 0.3;
    const team = Number(data.teamwork || 0) * 0.2;
    const comm = Number(data.communication || 0) * 0.1;
    const pres = Number(data.presentation || 0) * 0.1;
    return (innov + impact + team + comm + pres).toFixed(2);
  };

  // Agregar o Actualizar participante
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    const finalScore = calculateScore(formData);

    if (editingId) {
      setParticipants(
        participants.map((p) =>
          p.id === editingId
            ? { ...formData, id: editingId, totalScore: finalScore }
            : p
        )
      );
      setEditingId(null);
    } else {
      const newParticipant = {
        ...formData,
        id: Date.now(),
        totalScore: finalScore,
      };
      setParticipants([...participants, newParticipant]);
    }

    // Resetear formulario
    setFormData({
      name: "",
      innovation: "",
      impact: "",
      teamwork: "",
      communication: "",
      presentation: "",
    });
  };

  const handleEdit = (participant) => {
    setFormData(participant);
    setEditingId(participant.id);
    setActiveTab("dashboard"); // Ir al dashboard para editar
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Eliminar a este sujeto de prueba?")) {
      setParticipants(participants.filter((p) => p.id !== id));
    }
  };

  const handleResetAll = () => {
    if (
      window.confirm("¿Reiniciar toda la misión? Se borrarán todos los datos.")
    ) {
      setParticipants([]);
    }
  };

  // Ordenar participantes por puntaje descendente
  const sortedParticipants = [...participants].sort(
    (a, b) => b.totalScore - a.totalScore
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-red-500 selection:text-white pb-20 flex flex-col">
      {/* Header Temático */}
      <header className="bg-slate-950 border-b border-red-900/50 sticky top-0 z-20 shadow-lg shadow-red-900/10">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-red-600 p-2 rounded-lg animate-pulse">
                <Skull size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-wider text-red-500 uppercase md:text-2xl">
                  Misión Escala
                </h1>
                <p className="text-[10px] text-slate-400 tracking-widest uppercase md:text-xs">
                  Sistema de Evaluación RR.HH. 😈
                </p>
              </div>
            </div>
            <button
              onClick={handleResetAll}
              className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 border border-red-900/30 px-3 py-2 rounded hover:bg-red-900/20 transition-colors"
            >
              <RefreshCw size={14} />{" "}
              <span className="hidden md:inline">Reiniciar</span>
            </button>
          </div>

          {/* Navegación de Pestañas */}
          <nav className="flex space-x-1 bg-slate-900/50 p-1 rounded-lg border border-slate-800 w-full md:w-auto self-start">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === "dashboard"
                  ? "bg-slate-800 text-white shadow-sm border border-slate-600"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <LayoutDashboard size={16} /> Panel de Control
            </button>
            <button
              onClick={() => setActiveTab("table")}
              className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === "table"
                  ? "bg-slate-800 text-white shadow-sm border border-slate-600"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/50"
              }`}
            >
              <Table size={16} /> Tabla General
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 py-6 w-full">
        {/* VISTA: PANEL DE CONTROL (Form + Podio) */}
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* Formulario */}
            <div className="lg:col-span-4 xl:col-span-3 space-y-6">
              <div className="bg-slate-800/80 backdrop-blur border border-slate-700 rounded-xl p-5 shadow-xl sticky top-40">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-blue-400 border-b border-slate-700 pb-2">
                  <UserPlus size={20} />
                  Evaluar Equipo
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-slate-500 mb-1">
                      Nombre
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nombre del Equipo/Persona"
                      className="w-full bg-slate-900 border border-slate-600 rounded-lg p-2.5 focus:ring-2 focus:ring-red-500 outline-none text-white placeholder-slate-600 text-sm"
                      autoComplete="off"
                    />
                  </div>

                  <div className="space-y-3 bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                    <ScoreInput
                      icon={<Activity className="text-purple-400" size={14} />}
                      label="Innovación"
                      percent="30%"
                      name="innovation"
                      value={formData.innovation}
                      onChange={handleInputChange}
                    />
                    <ScoreInput
                      icon={<Monitor className="text-green-400" size={14} />}
                      label="Impacto"
                      percent="30%"
                      name="impact"
                      value={formData.impact}
                      onChange={handleInputChange}
                    />
                    <ScoreInput
                      icon={<Users className="text-blue-400" size={14} />}
                      label="Trabajo Equipo"
                      percent="20%"
                      name="teamwork"
                      value={formData.teamwork}
                      onChange={handleInputChange}
                    />
                    <ScoreInput
                      icon={<Megaphone className="text-yellow-400" size={14} />}
                      label="Comunicación"
                      percent="10%"
                      name="communication"
                      value={formData.communication}
                      onChange={handleInputChange}
                    />
                    <ScoreInput
                      icon={<Award className="text-pink-400" size={14} />}
                      label="Presentación"
                      percent="10%"
                      name="presentation"
                      value={formData.presentation}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className={`w-full py-2.5 px-4 rounded-lg font-bold text-sm uppercase tracking-widest transition-all transform active:scale-95 shadow-lg ${
                        editingId
                          ? "bg-yellow-600 hover:bg-yellow-500 text-white"
                          : "bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white"
                      }`}
                    >
                      <span className="flex items-center justify-center gap-2">
                        <Save size={18} />
                        {editingId ? "Actualizar" : "Registrar"}
                      </span>
                    </button>
                    {editingId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setFormData({
                            name: "",
                            innovation: "",
                            impact: "",
                            teamwork: "",
                            communication: "",
                            presentation: "",
                          });
                        }}
                        className="w-full mt-2 text-slate-400 text-xs hover:text-white py-1"
                      >
                        Cancelar Edición
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>

            {/* Podio y Lista Resumida */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              {/* PODIO ANIMADO */}
              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 min-h-[280px] flex items-end justify-center pb-8">
                {sortedParticipants.length === 0 ? (
                  <div className="text-center text-slate-600 flex flex-col items-center justify-center h-full pb-10">
                    <Skull size={48} className="mb-4 opacity-20" />
                    <p className="text-lg">Esperando datos de la misión...</p>
                    <p className="text-sm">
                      Registra puntajes para ver el ranking.
                    </p>
                  </div>
                ) : (
                  <div className="flex items-end gap-2 md:gap-8 w-full max-w-2xl justify-center">
                    {/* 2nd Place */}
                    <div
                      className={`flex flex-col items-center w-1/3 transition-all duration-700 ${
                        sortedParticipants[1]
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"
                      }`}
                    >
                      {sortedParticipants[1] && (
                        <>
                          <div className="text-center mb-2">
                            <div className="font-bold text-slate-300 text-sm md:text-base truncate max-w-[100px] md:max-w-none">
                              {sortedParticipants[1].name}
                            </div>
                            <div className="text-xs text-slate-500 font-mono">
                              {sortedParticipants[1].totalScore} pts
                            </div>
                          </div>
                          <div className="w-full bg-slate-700 h-32 rounded-t-lg border-t-4 border-slate-400 relative shadow-[0_0_15px_rgba(148,163,184,0.1)] flex justify-center">
                            <span className="absolute bottom-2 text-4xl font-black text-slate-800 select-none">
                              2
                            </span>
                            <Trophy className="text-slate-400 mt-4" size={32} />
                          </div>
                          <div className="bg-slate-800 text-[10px] md:text-xs text-center w-full py-1 text-slate-400">
                            Delivery 🍔
                          </div>
                        </>
                      )}
                    </div>

                    {/* 1st Place */}
                    <div
                      className={`flex flex-col items-center w-1/3 -mt-8 z-10 transition-all duration-700 ${
                        sortedParticipants[0]
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"
                      }`}
                    >
                      {sortedParticipants[0] && (
                        <>
                          <div className="text-center mb-2 relative">
                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 animate-bounce">
                              👑
                            </div>
                            <div className="font-bold text-yellow-400 text-sm md:text-lg truncate max-w-[120px] md:max-w-none">
                              {sortedParticipants[0].name}
                            </div>
                            <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                              {sortedParticipants[0].totalScore} pts
                            </span>
                          </div>
                          <div className="w-full bg-gradient-to-b from-slate-700 to-slate-800 h-44 rounded-t-lg border-t-4 border-yellow-500 relative shadow-[0_0_25px_rgba(234,179,8,0.2)] flex justify-center">
                            <span className="absolute bottom-2 text-5xl font-black text-slate-900/50 select-none">
                              1
                            </span>
                            <Trophy
                              className="text-yellow-500 mt-6 drop-shadow-md"
                              size={48}
                            />
                          </div>
                          <div className="bg-yellow-900/30 border border-yellow-500/20 text-[10px] md:text-xs text-center w-full py-1.5 text-yellow-200 font-bold">
                            Bono USD 💰
                          </div>
                        </>
                      )}
                    </div>

                    {/* 3rd Place */}
                    <div
                      className={`flex flex-col items-center w-1/3 transition-all duration-700 ${
                        sortedParticipants[2]
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-10"
                      }`}
                    >
                      {sortedParticipants[2] && (
                        <>
                          <div className="text-center mb-2">
                            <div className="font-bold text-amber-700 text-sm md:text-base truncate max-w-[100px] md:max-w-none">
                              {sortedParticipants[2].name}
                            </div>
                            <div className="text-xs text-slate-500 font-mono">
                              {sortedParticipants[2].totalScore} pts
                            </div>
                          </div>
                          <div className="w-full bg-slate-700 h-24 rounded-t-lg border-t-4 border-amber-700 relative shadow-[0_0_15px_rgba(180,83,9,0.1)] flex justify-center">
                            <span className="absolute bottom-2 text-4xl font-black text-slate-800 select-none">
                              3
                            </span>
                            <Trophy className="text-amber-700 mt-4" size={28} />
                          </div>
                          <div className="bg-slate-800 text-[10px] md:text-xs text-center w-full py-1 text-slate-400">
                            Certificado 📜
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Lista Rápida */}
              <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
                <div className="p-3 bg-slate-900/50 border-b border-slate-700">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Últimos Registros
                  </h3>
                </div>
                <div className="divide-y divide-slate-700">
                  {sortedParticipants.slice(0, 5).map((p, i) => (
                    <div
                      key={p.id}
                      className="p-3 flex items-center justify-between hover:bg-slate-700/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded ${
                            i < 3
                              ? "bg-white text-black"
                              : "text-slate-500 bg-slate-800"
                          }`}
                        >
                          {i + 1}
                        </span>
                        <span className="font-medium">{p.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <span className="text-sm font-bold text-white">
                            {p.totalScore}
                          </span>
                          <span className="text-[10px] text-slate-500 ml-1">
                            pts
                          </span>
                        </div>
                        <button
                          onClick={() => handleEdit(p)}
                          className="text-blue-400 hover:text-white"
                        >
                          <Monitor size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {sortedParticipants.length === 0 && (
                    <div className="p-4 text-center text-xs text-slate-600">
                      Sin datos
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VISTA: TABLA DETALLADA */}
        {activeTab === "table" && (
          <div className="animate-in fade-in zoom-in-95 duration-300">
            <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-2xl">
              <div className="p-4 bg-slate-900 border-b border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Table size={20} className="text-blue-500" />
                    Tabla General de Resultados
                  </h2>
                  <p className="text-xs text-slate-400">
                    Detalle completo de todas las categorías evaluadas.
                  </p>
                </div>
                <div className="bg-slate-800 px-3 py-1 rounded-full border border-slate-600 text-xs font-mono text-slate-300">
                  Total Participantes: {participants.length}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead>
                    <tr className="bg-slate-950/50 text-slate-400 border-b border-slate-700">
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider">
                        # Rank
                      </th>
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider">
                        Participante
                      </th>
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider text-purple-400">
                        Innovación (30%)
                      </th>
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider text-green-400">
                        Impacto (30%)
                      </th>
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider text-blue-400">
                        Equipo (20%)
                      </th>
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider text-yellow-400">
                        Comms (10%)
                      </th>
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider text-pink-400">
                        Present (10%)
                      </th>
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider text-white text-right">
                        Puntaje Total
                      </th>
                      <th className="px-6 py-4 font-bold uppercase text-xs tracking-wider text-center">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {sortedParticipants.length === 0 ? (
                      <tr>
                        <td
                          colSpan="9"
                          className="px-6 py-12 text-center text-slate-500 italic"
                        >
                          No hay datos registrados para mostrar en la tabla.
                        </td>
                      </tr>
                    ) : (
                      sortedParticipants.map((p, index) => (
                        <tr
                          key={p.id}
                          className={`hover:bg-slate-700/40 transition-colors ${
                            index < 3 ? "bg-slate-800/30" : ""
                          }`}
                        >
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                                index === 0
                                  ? "bg-yellow-500 text-black shadow-lg shadow-yellow-500/20"
                                  : index === 1
                                  ? "bg-slate-400 text-black"
                                  : index === 2
                                  ? "bg-amber-700 text-white"
                                  : "text-slate-500 bg-slate-800"
                              }`}
                            >
                              {index + 1}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-bold text-white">{p.name}</div>
                            {index === 0 && (
                              <span className="text-[10px] text-yellow-500">
                                🏆 Líder Actual
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-purple-200 font-mono">
                            {p.innovation}
                          </td>
                          <td className="px-6 py-4 text-green-200 font-mono">
                            {p.impact}
                          </td>
                          <td className="px-6 py-4 text-blue-200 font-mono">
                            {p.teamwork}
                          </td>
                          <td className="px-6 py-4 text-yellow-200 font-mono">
                            {p.communication}
                          </td>
                          <td className="px-6 py-4 text-pink-200 font-mono">
                            {p.presentation}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span className="text-lg font-black text-white">
                              {p.totalScore}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleEdit(p)}
                                className="p-1.5 hover:bg-blue-900/50 text-blue-400 rounded transition-colors"
                                title="Editar"
                              >
                                <Monitor size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(p.id)}
                                className="p-1.5 hover:bg-red-900/50 text-red-400 rounded transition-colors"
                                title="Eliminar"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="text-center text-slate-600 text-[10px] py-4 bg-slate-900 border-t border-slate-800">
        <p>SCAPEROOM: ¡NO HAY ESCAPE! | MISIÓN ESCALA 2025</p>
      </footer>
    </div>
  );
};

// Helper Input simplificado para ocupar menos espacio
const ScoreInput = ({ icon, label, percent, name, value, onChange }) => (
  <div className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-2 w-1/3">
      {icon}
      <div className="flex flex-col">
        <label className="text-[10px] text-slate-300 font-medium leading-none">
          {label}
        </label>
        <span className="text-[9px] text-slate-500">{percent}</span>
      </div>
    </div>
    <div className="flex items-center gap-2 flex-1">
      <input
        type="range"
        name={name}
        min="0"
        max="100"
        value={value || 0}
        onChange={onChange}
        className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-red-600"
      />
      <input
        type="number"
        name={name}
        min="0"
        max="100"
        value={value}
        onChange={onChange}
        className="w-10 bg-slate-800 border border-slate-600 rounded text-center text-xs py-1 focus:ring-1 focus:ring-red-500 outline-none text-white"
      />
    </div>
  </div>
);

export default App;
