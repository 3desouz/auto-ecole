import React, { useState } from "react";
import { T } from "../theme.js";
import { useMobile } from "../utils.jsx";
import { Card, Stitle, KpiCard } from "../components/UI.jsx";
const GRILLE = [
  {categorie:"Permis B",prestation:"Forfait permis B (20h + code)",unite:"forfait",prix_min:1290,prix_max:1490,notes:"Inclus 2 examens blancs + code"},
  {categorie:"Permis B",prestation:"Forfait permis B (30h + code)",unite:"forfait",prix_min:1690,prix_max:1990,notes:"Recommandé débutants"},
  {categorie:"Permis B",prestation:"Heure de conduite seule",unite:"heure",prix_min:55,prix_max:65,notes:"Double commande"},
  {categorie:"Permis B",prestation:"Examen permis B (présentation)",unite:"u",prix_min:30,prix_max:45,notes:"Hors frais préfecture"},
  {categorie:"Permis B",prestation:"Repassage permis (heures sup)",unite:"heure",prix_min:55,prix_max:65,notes:"Après échec"},
  {categorie:"Permis B",prestation:"Évaluation diagnostique",unite:"forfait",prix_min:55,prix_max:75,notes:"Avant devis"},
  {categorie:"Permis Moto A2",prestation:"Forfait permis A2 (20h)",unite:"forfait",prix_min:1100,prix_max:1400,notes:"BSD + plateau + circulation"},
  {categorie:"Permis Moto A2",prestation:"Heure conduite moto",unite:"heure",prix_min:60,prix_max:72,notes:"Avec moniteur"},
  {categorie:"Permis Moto A2",prestation:"Journée plateau seule",unite:"forfait",prix_min:180,prix_max:260,notes:"BSD ou remise à niveau"},
  {categorie:"Permis Moto A2",prestation:"Permis A (A2 → A)",unite:"forfait",prix_min:320,prix_max:480,notes:"Formation 7h après 2 ans A2"},
  {categorie:"Code de la route",prestation:"Formation code ENR 3 mois",unite:"forfait",prix_min:280,prix_max:350,notes:"Accès illimité + livret"},
  {categorie:"Code de la route",prestation:"Examen blanc code",unite:"passage",prix_min:25,prix_max:35,notes:"Conditions réelles"},
  {categorie:"Code de la route",prestation:"Livret code 2025",unite:"u",prix_min:15,prix_max:20,notes:""},
  {categorie:"Code de la route",prestation:"Révision accélérée 1 sem.",unite:"forfait",prix_min:180,prix_max:280,notes:"Cours intensifs"},
  {categorie:"Conduite accompagnée",prestation:"Forfait AAC (30h moniteur)",unite:"forfait",prix_min:1380,prix_max:1680,notes:"Dès 15 ans, livret + RDV"},
  {categorie:"Conduite accompagnée",prestation:"RDV préalable AAC",unite:"forfait",prix_min:55,prix_max:75,notes:"Évaluation + contrat"},
  {categorie:"Conduite accompagnée",prestation:"Extension heures AAC",unite:"heure",prix_min:55,prix_max:65,notes:"Heures supplémentaires"},
];
const CATS = ['Permis B', 'Permis Moto A2', 'Code de la route', 'Conduite accompagnée'];
const CAT_COLORS = {"Permis B":"#D42020","Permis Moto A2":"#4A6A9A","Code de la route":"#2A8A5A","Conduite accompagnée":"#8A5A1A"};
export default function PageTarifs() {
  const isMobile = useMobile();
  const [cat,setCat] = useState("Tous");
  const [q,setQ] = useState("");
  const rows = GRILLE.filter(r=>(cat==="Tous"||r.categorie===cat)&&(!q||r.prestation.toLowerCase().includes(q.toLowerCase())));
  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
        <div>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:isMobile?22:28,fontWeight:400,color:T.ink}}>Grille tarifaire</h1>
          <p style={{fontSize:12,color:T.inkMuted}}>Tarifs formation — Rennes (35) · 2025. Financement CPF possible.</p>
        </div>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="🔍 Rechercher..." style={{padding:"8px 14px",fontSize:12,fontFamily:"Syne,sans-serif",border:`1px solid ${T.border}`,borderRadius:8,background:T.surfaceAlt,color:T.ink,outline:"none",width:200}}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:isMobile?"repeat(2,1fr)":"repeat(4,1fr)",gap:14}}>
        <KpiCard key="Formations" label="Formations" value="24" sub="4 catégories" accent={T.gold}/>,<KpiCard key="Forfait Permis B" label="Forfait Permis B" value="dès 1 290 €" sub="20h + code + examens" accent={T.gold}/>,<KpiCard key="Heure conduite" label="Heure conduite" value="55–65 €" sub="Avec moniteur" accent={T.gold}/>,<KpiCard key="CPF" label="CPF" value="Finançable" sub="Sous conditions OPCO" accent={T.gold}/>
      </div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
        {["Tous",...CATS].map(c=>{
          const color=c==="Tous"?T.gold:CAT_COLORS[c]||T.inkMuted;
          const active=cat===c;
          return(<button key={c} onClick={()=>setCat(c)} style={{background:active?color:"transparent",color:active?"#fff":color,border:`1.5px solid ${color}`,borderRadius:20,padding:"5px 14px",cursor:"pointer",fontSize:11,fontFamily:"Syne,sans-serif",fontWeight:active?700:500}}>{c}</button>);
        })}
        <span style={{marginLeft:"auto",fontSize:11,color:T.inkFaint}}>{rows.length} prestation{rows.length>1?"s":""}</span>
      </div>
      {CATS.filter(c=>cat==="Tous"||cat===c).map(c=>{
        const r=rows.filter(x=>x.categorie===c); if(!r.length) return null;
        const color=CAT_COLORS[c]||T.gold;
        return (<Card key={c}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
            <div style={{width:4,height:22,borderRadius:2,background:color,flexShrink:0}}/>
            <Stitle style={{marginBottom:0,color}}>{""+c}</Stitle>
            <span style={{fontSize:11,color:T.inkFaint,marginLeft:"auto"}}>{r.length} prestation{r.length>1?"s":""}</span>
          </div>
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",minWidth:500,borderCollapse:"collapse"}}>
              <thead><tr>{[["prestation","Prestation"],["unite","Unité"],["prix_min","Min HT"],["prix_max","Max HT"],["notes","Remarques"]].map(([k,l])=><th key={k} className="th">{l}</th>)}</tr></thead>
              <tbody>{r.map((x,i)=>{
                const m=x.prix_max>0&&x.prix_min!==x.prix_max?Math.round((x.prix_min+x.prix_max)/2):null;
                return(<tr key={i} className="rh">
                  <td className="td" style={{fontWeight:600}}>{""+x.prestation}</td>
                  <td className="td"><span className="pill" style={{background:T.surfaceAlt,color:T.inkMuted}}>{""+x.unite}</span></td>
                  <td className="td" style={{color:T.ok,fontWeight:700}}>{""+( x.prix_min>0?x.prix_min+" €":"Sur devis" )}</td>
                  <td className="td"><div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontWeight:700,color:T.danger}}>{""+( x.prix_max>0?x.prix_max+" €":"—" )}</span>{m&&<span style={{fontSize:10,color:T.inkFaint,background:T.surfaceAlt,borderRadius:4,padding:"1px 6px"}}>moy.{m}€</span>}</div></td>
                  <td className="td" style={{color:T.inkFaint,fontSize:11}}>{""+( x.notes||"—" )}</td>
                </tr>);
              })}
              </tbody>
            </table>
          </div>
        </Card>);
      })}
      <div style={{background:T.surfaceAlt,border:`1px solid ${T.border}`,borderRadius:12,padding:"14px 18px",display:"flex",gap:10}}>
        <span style={{fontSize:16}}>ℹ️</span>
        <p style={{fontSize:11,color:T.inkMuted,lineHeight:1.7}}><strong>Prix indicatifs HT 2025.</strong> Ces tarifs sont donnés à titre indicatif. Tout engagement de prix fait l'objet d'un devis signé. TVA applicable selon réglementation en vigueur.</p>
      </div>
    </div>
  );
}