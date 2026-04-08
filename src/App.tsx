import React, { useState } from 'react';

const IconExternalLink = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
);

const CustomDesignPanel = () => {
  const [activeTab, setActiveTab] = useState('Ahşap & Dekorasyon');

  const data = {
    "Ahşap & Dekorasyon": [
      {
        title: "Wooden Custom Nursery Wall Sign",
        note: "Bebek odası için kişiselleştirilmiş ahşap isimlikler.",
        items: [
          { url: "https://www.etsy.com/listing/4412940209", img: "https://i.etsystatic.com/62362606/r/il/442c33/7449820722/il_1588xN.7449820722_f8cd.jpg"},
          { url: "https://www.etsy.com/listing/4414063839", img: "https://i.etsystatic.com/62362606/r/il/b96e58/7500453879/il_1588xN.7500453879_d0hw.jpg"},
          { url: "https://www.etsy.com/listing/4440893056", img: "https://i.etsystatic.com/62362606/r/il/66a4ca/7682579019/il_1588xN.7682579019_83sy.jpg"},
          { url: "https://www.etsy.com/listing/4446388962", img: "https://i.etsystatic.com/62362606/r/il/9976aa/7635837200/il_1588xN.7635837200_b15d.jpg"},
          { url: "https://www.etsy.com/listing/4413483933", img: "https://i.etsystatic.com/62362606/r/il/ba14f8/7499378309/il_1588xN.7499378309_rypm.jpg"},
          { url: "https://www.etsy.com/listing/4427748887", img: "https://i.etsystatic.com/63174662/r/il/7deee0/7832099572/il_1588xN.7832099572_hefa.jpg"},
          { url: "https://www.etsy.com/listing/1766253855", img: "https://i.etsystatic.com/9089295/r/il/5a66f9/6142768658/il_1588xN.6142768658_lb0e.jpg"},
          { url: "https://www.etsy.com/listing/1706401295", img: "https://i.etsystatic.com/48718879/r/il/cd5ac5/5886040344/il_1588xN.5886040344_mkw3.jpg" },
          { url: "https://www.etsy.com/listing/1773545674", img: "https://i.etsystatic.com/27146719/r/il/bb0e59/7799935563/il_1588xN.7799935563_hb0y.jpg"},
          { url: "https://www.etsy.com/listing/4462950540", img: "https://i.etsystatic.com/6399789/r/il/e7ae77/7746027810/il_1588xN.7746027810_dljt.jpg" },
          { url: "https://www.etsy.com/listing/4322936006", img: "https://i.etsystatic.com/27273876/r/il/a1861b/4877644554/il_1588xN.4877644554_iohw.jpg" }
        ]
      },
      {
        title: "Ahşap Wall Dekor",
        note: "Katmanlı (layered) ve temalı duvar dekorasyonları.",
        items: [
          { url: "https://www.etsy.com/listing/1451690569", img: "https://i.etsystatic.com/9089295/r/il/6e9d94/4825030969/il_1588xN.4825030969_k3t5.jpg" },
          { url: "https://www.etsy.com/listing/4304750390", img: "https://i.etsystatic.com/34236901/r/il/48a393/6906594287/il_1588xN.6906594287_98qx.jpg"},
          { url: "https://www.etsy.com/listing/1737623749", img: "https://i.etsystatic.com/34236901/r/il/ccf10e/6218041260/il_1588xN.6218041260_cvrb.jpg"},
          { url: "https://www.etsy.com/listing/1521236569", img: "https://i.etsystatic.com/22006096/r/il/21c9c6/5128327947/il_1588xN.5128327947_hmgl.jpg"},
          { url: "https://www.etsy.com/listing/1885222304", img: "https://i.etsystatic.com/47318144/r/il/5a833f/6821092621/il_1588xN.6821092621_hvi7.jpg"},
          { url: "https://www.etsy.com/listing/1736249189", img: "https://i.etsystatic.com/10277248/r/il/128467/6059229355/il_1588xN.6059229355_nrgu.jpg"}
        ]
      }
    ],
    "Çıkartma & Vinil": [
      {
        title: "Wall Decal",
        note: "Avengers, Hulk, Spiderman temalı duvar çıkartmaları.",
        items: [
          { url: "https://www.etsy.com/listing/1158642021", img: "https://i.etsystatic.com/25910350/r/il/861392/3637972507/il_1588xN.3637972507_dj3p.jpg"}
        ]
      },
      {
        title: "Wall Paper",
        note: "Peel & Stick kumaş duvar kağıtları ve çocuk odası tasarımları.",
        items: [
          { url: "https://www.etsy.com/listing/1115552629", img: "https://i.etsystatic.com/8124481/r/il/929c6a/3682383642/il_1588xN.3682383642_8w8x.jpg" },
          { url: "https://www.etsy.com/listing/1600569951", img: "https://i.etsystatic.com/21916011/r/il/1046f3/6913274134/il_1588xN.6913274134_r2f0.jpg"}
        ]
      }
    ]
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Header */}
        <header style={{ backgroundColor: '#0f172a', color: 'white', padding: '30px', borderRadius: '16px', textAlign: 'center', marginBottom: '25px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
          <h1 style={{ margin: 0, fontSize: '28px', letterSpacing: '1px' }}>CUSTOM DESIGN</h1>
          <p style={{ margin: '8px 0 0', opacity: 0.7, fontSize: '14px' }}>Tasarım Takip ve Referans Katalogu</p>
        </header>

        {/* Tab Menü */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '25px' }}>
          {Object.keys(data).map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)} 
              style={{ 
                flex: 1, padding: '15px', borderRadius: '12px', border: 'none', fontWeight: 'bold', cursor: 'pointer',
                backgroundColor: activeTab === tab ? '#4f46e5' : 'white',
                color: activeTab === tab ? 'white' : '#64748b',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                transition: 'all 0.3s'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* İçerik Kartları */}
        <div style={{ display: 'grid', gap: '30px' }}>
          {data[activeTab].map((section, idx) => (
            <div key={idx} style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <div style={{ borderBottom: '2px solid #f1f5f9', paddingBottom: '12px', marginBottom: '20px' }}>
                <h2 style={{ margin: 0, fontSize: '20px', color: '#1e293b' }}>{section.title}</h2>
                <p style={{ margin: '4px 0 0', fontSize: '14px', color: '#94a3b8' }}>{section.note}</p>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '20px' }}>
                {section.items.map((item, iIdx) => (
                  <a 
                    key={iIdx} 
                    href={item.url} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', transition: 'transform 0.2s', backgroundColor: '#f8fafc' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                      <img 
                        src={item.img} 
                        alt="Ürün" 
                        onError={(e) => { e.target.src = "https://via.placeholder.com/300?text=Gorsel+Bekleniyor"; }}
                        style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block' }} 
                      />
                      <div style={{ padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white' }}>
                        <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>Ürün #{iIdx + 1}</span>
                        <div style={{ color: '#4f46e5' }}>
                          <IconExternalLink />
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <footer style={{ textAlign: 'center', marginTop: '40px', paddingBottom: '20px', color: '#94a3b8', fontSize: '12px' }}>
          © 2026 Custom Design Panel | E-Ticaret Planlama v2.0
        </footer>

      </div>
    </div>
  );
};

export default CustomDesignPanel;