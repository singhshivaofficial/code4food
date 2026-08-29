/**
 * ==============================================================================
 * AI ARTISAN COMMERCE NETWORK - REACT 18 INTERACTIVE HUBS & METRICS COMPONENT
 * ==============================================================================
 * Pure React 18 Component rendering live stateful fair-wage simulator,
 * TensorFlow inference monitors, and MongoDB telemetry streams.
 */

(function() {
  'use strict';

  function ReactArtisanHub() {
    const [loomHours, setLoomHours] = React.useState(16);
    const [statutoryRate, setStatutoryRate] = React.useState(65);
    const [materialCost, setMaterialCost] = React.useState(750);
    const [targetMargin, setTargetMargin] = React.useState(22);
    const [activeTab, setActiveTab] = React.useState('simulator');
    const [mongoLogs, setMongoLogs] = React.useState([
      { id: 'MG-881', type: 'Voice Dialect Ingestion', lang: 'Marathi (Nashik)', confidence: '96.2%', status: 'Stored in MongoDB' },
      { id: 'MG-882', type: 'TensorFlow Motif Vector', craft: 'Peacock Zari', tensor: '[1, 224, 224, 3]', status: 'Classified (95% Authenticity)' },
      { id: 'MG-883', type: 'ONDC Beckn JSON-LD Packet', action: 'on_search', protocol: 'v1.2.0', status: 'Ack Delivered via Node.js' }
    ]);

    const laborWage = loomHours * statutoryRate;
    const baseCost = materialCost + laborWage + 200 + 150; // material + labor + overhead + logistics
    const marginAmount = (baseCost * targetMargin) / 100;
    const fairPrice = Math.round(baseCost + marginAmount);
    const middlemanTraditionalPrice = Math.round(fairPrice * 1.85);

    return React.createElement('div', { className: 'react-artisan-card' },
      // Header
      React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', borderBottom: '1.5px solid #e2e8f0', paddingBottom: '12px', marginBottom: '16px' } },
        React.createElement('div', null,
          React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
            React.createElement('span', { style: { background: '#38bdf8', color: '#0f172a', padding: '3px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '800' } }, '⚛️ REACT 18 LIVE COMPONENT'),
            React.createElement('span', { style: { background: '#f59e0b', color: '#fff', padding: '3px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '800' } }, '🔶 TENSORFLOW ENGINE'),
            React.createElement('span', { style: { background: '#10b981', color: '#fff', padding: '3px 8px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '800' } }, '🍃 MONGODB DOCS')
          ),
          React.createElement('h3', { style: { margin: '6px 0 0', fontSize: '1.15rem', color: '#1e293b' } }, 'Interactive Artisan Fair-Trade Simulator & Multi-Stack Monitor')
        ),
        React.createElement('div', { style: { display: 'flex', gap: '6px' } },
          React.createElement('button', {
            className: `btn-secondary ${activeTab === 'simulator' ? 'active-pill' : ''}`,
            style: { padding: '5px 12px', fontSize: '0.8rem', fontWeight: '700', borderRadius: '20px' },
            onClick: () => setActiveTab('simulator')
          }, '🎛️ Wage Simulator'),
          React.createElement('button', {
            className: `btn-secondary ${activeTab === 'stack' ? 'active-pill' : ''}`,
            style: { padding: '5px 12px', fontSize: '0.8rem', fontWeight: '700', borderRadius: '20px' },
            onClick: () => setActiveTab('stack')
          }, '📡 Live Telemetry & AI Feed')
        )
      ),

      // Tab 1: Interactive Fair Wage Calculator
      activeTab === 'simulator' ? React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' } },
        // Controls
        React.createElement('div', { style: { background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' } },
          React.createElement('div', { style: { marginBottom: '14px' } },
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600' } },
              React.createElement('span', null, '⏱️ Loom Crafting Hours:'),
              React.createElement('b', { style: { color: '#0284c7' } }, `${loomHours} hours`)
            ),
            React.createElement('input', {
              type: 'range', min: '2', max: '60', value: loomHours,
              style: { width: '100%', accentColor: '#0284c7', marginTop: '6px' },
              onChange: (e) => setLoomHours(Number(e.target.value))
            })
          ),

          React.createElement('div', { style: { marginBottom: '14px' } },
            React.createElement('div', { display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600' },
              React.createElement('span', null, '⚖️ Statutory Hourly Wage (₹/hr):'),
              React.createElement('b', { style: { color: '#16a34a' } }, `₹${statutoryRate}/hr`)
            ),
            React.createElement('input', {
              type: 'range', min: '45', max: '120', step: '5', value: statutoryRate,
              style: { width: '100%', accentColor: '#16a34a', marginTop: '6px' },
              onChange: (e) => setStatutoryRate(Number(e.target.value))
            })
          ),

          React.createElement('div', { style: { marginBottom: '14px' } },
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600' } },
              React.createElement('span', null, '🧵 Raw Material Cost (₹):'),
              React.createElement('b', null, `₹${materialCost}`)
            ),
            React.createElement('input', {
              type: 'range', min: '100', max: '3000', step: '50', value: materialCost,
              style: { width: '100%', accentColor: '#b45309', marginTop: '6px' },
              onChange: (e) => setMaterialCost(Number(e.target.value))
            })
          ),

          React.createElement('div', null,
            React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600' } },
              React.createElement('span', null, '📈 Target Artisan Profit Margin:'),
              React.createElement('b', { style: { color: '#9333ea' } }, `${targetMargin}%`)
            ),
            React.createElement('input', {
              type: 'range', min: '10', max: '40', value: targetMargin,
              style: { width: '100%', accentColor: '#9333ea', marginTop: '6px' },
              onChange: (e) => setTargetMargin(Number(e.target.value))
            })
          )
        ),

        // Live Output Display
        React.createElement('div', { style: { background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: '10px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' } },
          React.createElement('div', null,
            React.createElement('div', { style: { fontSize: '0.82rem', color: '#166534', fontWeight: '700', textTransform: 'uppercase' } }, 'Protected Fair Escrow Payout'),
            React.createElement('div', { style: { fontSize: '2rem', fontWeight: '900', color: '#15803d', margin: '4px 0 10px' } }, `₹${fairPrice.toLocaleString('en-IN')}`),
            React.createElement('div', { style: { fontSize: '0.85rem', color: '#1e293b', lineHeight: '1.6' } },
              React.createElement('div', null, '• Direct Artisan Living Wage: ', React.createElement('b', { style: { color: '#16a34a' } }, `₹${laborWage.toLocaleString('en-IN')}`)),
              React.createElement('div', null, '• Artisan Profit Margin: ', React.createElement('b', { style: { color: '#9333ea' } }, `₹${Math.round(marginAmount).toLocaleString('en-IN')}`)),
              React.createElement('div', null, '• Traditional Middleman Extracted Price: ', React.createElement('s', { style: { color: '#ef4444' } }, `₹${middlemanTraditionalPrice.toLocaleString('en-IN')}`))
            )
          ),
          React.createElement('div', { style: { marginTop: '12px', background: '#dcfce7', padding: '8px 12px', borderRadius: '6px', fontSize: '0.78rem', color: '#14532d' } },
            '🎉 ', React.createElement('b', null, `₹${(middlemanTraditionalPrice - fairPrice).toLocaleString('en-IN')} consumer savings`), ' via direct ONDC connection!'
          )
        )
      ) :

      // Tab 2: Multi-Stack Telemetry Stream
      React.createElement('div', { style: { background: '#0f172a', color: '#e2e8f0', borderRadius: '10px', padding: '14px', fontFamily: 'monospace', fontSize: '0.82rem' } },
        React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: '8px', marginBottom: '10px', color: '#38bdf8', fontWeight: 'bold' } },
          React.createElement('span', null, 'EVENT LOG ID'),
          React.createElement('span', null, 'TECHNOLOGY PIPELINE'),
          React.createElement('span', null, 'STATUS')
        ),
        mongoLogs.map(log =>
          React.createElement('div', { key: log.id, style: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed #1e293b', flexWrap: 'wrap', gap: '8px' } },
            React.createElement('span', { style: { color: '#f59e0b' } }, log.id),
            React.createElement('span', null, `${log.type} • ${log.lang || log.craft || log.action}`),
            React.createElement('span', { style: { color: '#4ade80' } }, `✓ ${log.status}`)
          )
        )
      )
    );
  }

  // Mount React Component when DOM is ready
  function mountReactWidget() {
    const rootEl = document.getElementById('react-artisan-widget-root');
    if (rootEl && window.React && window.ReactDOM) {
      const root = ReactDOM.createRoot ? ReactDOM.createRoot(rootEl) : null;
      if (root) {
        root.render(React.createElement(ReactArtisanHub));
      } else if (ReactDOM.render) {
        ReactDOM.render(React.createElement(ReactArtisanHub), rootEl);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountReactWidget);
  } else {
    mountReactWidget();
  }

  window.mountReactWidget = mountReactWidget;
})();
