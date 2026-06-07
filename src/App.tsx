import { useState } from 'react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import './style.css'
import TotalOrdenDeliveryToday from './components/TotalOrdenDeliveryToday'

// Datos de ejemplo
const datosPedidos = [
  { name: 'Críticos', value: 2, color: '#ef4444' }, // Rojo
  { name: 'Altos', value: 6, color: '#f97316' },    // Naranja
  { name: 'Medios', value: 1, color: '#eab308' },   // Amarillo
  { name: 'Normales', value: 1, color: '#3b82f6' }  // Azul
]

function App() {
  // Estado para controlar qué vista mostrar
  const [vista, setVista] = useState<'tarjetas' | 'circular' | 'barras'>('tarjetas')
  const totalPedidos = 10

  return (
    <div className="dashboard-wrapper">
      {/* Controles de Vista */}
      <div className="view-controls">
        <button 
          className={vista === 'tarjetas' ? 'active' : ''} 
          onClick={() => setVista('tarjetas')}
        >
          Tarjetas
        </button>
        <button 
          className={vista === 'circular' ? 'active' : ''} 
          onClick={() => setVista('circular')}
        >
          Gráfico Circular
        </button>
        <button 
          className={vista === 'barras' ? 'active' : ''} 
          onClick={() => setVista('barras')}
        >
          Gráfico de Barras
        </button>
      </div>

      {/* Renderizado Condicional de las Vistas */}
      <div className="view-container">
        
        {vista === 'tarjetas' && (
          <div className='container__table-orden'>
            <TotalOrdenDeliveryToday totalOrden={totalPedidos} label={"Pedidos para entregar hoy"}/>
            <TotalOrdenDeliveryToday totalOrden={datosPedidos[0].value} label={"Pedidos críticos"}/>
            <TotalOrdenDeliveryToday totalOrden={datosPedidos[1].value} label={"Pedidos altos"}/>
            <TotalOrdenDeliveryToday totalOrden={datosPedidos[2].value} label={"Pedidos medios"}/>
            <TotalOrdenDeliveryToday totalOrden={datosPedidos[3].value} label={"Pedidos normales"}/>
          </div>
        )}

        {vista === 'circular' && (
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={datosPedidos}
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {datosPedidos.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                {/* Tooltip con estilos limpios */}
                <Tooltip 
                  offset={40} 
                  contentStyle={{ 
                    borderRadius: '8px', 
                    border: 'none', 
                    boxShadow: '0 4px 10px rgba(0,0,0,0.15)' 
                  }}
                  itemStyle={{ fontWeight: 'bold' }}
                  wrapperStyle={{ zIndex: 100 }}
                />
                {/* Leyenda en la parte inferior */}
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle" 
                  wrapperStyle={{ paddingTop: '20px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Número total en el centro del gráfico */}
            <div className="chart-center-text" style={{ marginTop: '-20px' }}>
              <span className="total-number">{totalPedidos}</span>
              <span className="total-label">Total Hoy</span>
            </div>
          </div>
        )}

        {vista === 'barras' && (
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={datosPedidos} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip cursor={{fill: '#f1f5f9'}} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {datosPedidos.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

      </div>
    </div>
  )
}

export default App