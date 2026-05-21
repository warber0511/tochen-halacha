import { useState } from "react";

const COLORS = {
  bg: "#0f0e0a",
  card: "#1a1814",
  border: "#2e2a22",
  gold: "#c9a84c",
  goldLight: "#e8c97a",
  goldDark: "#8a6e2f",
  text: "#e8e0cc",
  textDim: "#9a8e72",
  permitted: "#2d5a27",
  permittedLight: "#4a9e40",
  forbidden: "#5a1a1a",
  forbiddenLight: "#c0392b",
  machloket: "#2a3d5a",
  machloketLight: "#4a7ab5",
  node: "#23201a",
};

const trees = [
  {
    id: "chitouk",
    title: "א. חיתוך ירקות ואוכלין",
    titleFr: "Coupe des légumes et aliments",
    description: "Arbre décisionnel selon les différentes opinions des Rishonim et Aharonim",
    root: {
      question: "L'aliment est-il coupé finement (דק דק) ?",
      heb: "האם חותך דק דק?",
      yes: {
        question: "L'aliment provient-il du sol (גידולי קרקע) ?",
        heb: "האם הוא גידולי קרקע?",
        no: {
          label: "PERMIS selon tous",
          heb: "מותר לכולי עלמא",
          status: "permitted",
          source: "תרומת הדשן: בשר אינו גידולי קרקע, לא שייך טחינה",
          sourceFr: "Téromat HaDéshen : la viande n'est pas un produit du sol, la loi de meulage ne s'applique pas"
        },
        yes: {
          question: "S'agit-il de la bette (סילקא) ou d'un légume habituellement broyé ?",
          heb: "האם זה סילקא או ירק שדרכו לטחון?",
          yes: {
            question: "Coupe-t-il immédiatement avant de manger (לאלתר) ?",
            heb: "האם חותך לאלתר?",
            yes: {
              label: "PERMIS (Rashba, Rema)",
              heb: "מותר — רשב\"א, רמ\"א",
              status: "permitted",
              source: "רשב\"א: כשם שבורר לאלתר מותר, כך טוחן לאלתר מותר",
              sourceFr: "Rashba : de même que le tri immédiat est permis, le broyage immédiat est permis",
              nuance: "Il est néanmoins recommandé (Mishna Brura) de couper en morceaux un peu grands"
            },
            no: {
              question: "Coupe-t-il pour cuisiner (כדי לבשל) ?",
              heb: "האם חותך לצורך בישול?",
              yes: {
                label: "INTERDIT bibliquement",
                heb: "אסור מן התורה",
                status: "forbidden",
                source: "רמב\"ם: המחתך ירק דק דק כדי לבשלו — תולדת טוחן וחייב",
                sourceFr: "Rambam : couper finement pour cuire est une dérivée de meulage, passible"
              },
              no: {
                label: "INTERDIT (rabbinique selon Rambam)",
                heb: "אסור מדרבנן (רמב\"ם)",
                status: "machloket",
                source: "רמב\"ם: נראה כטוחן. חזו\"א: אסור אף לאכול. ב\"י: אפשר דשרי",
                sourceFr: "Rambam : ressemble au meulage. Hazon Ish : interdit même pour manger. Beit Yossef : peut-être permis"
              }
            }
          },
          no: {
            question: "Le légume peut-il être mangé tel quel (cru) ?",
            heb: "האם ראוי לאכילה כמות שהוא?",
            yes: {
              question: "Coupe-t-il immédiatement avant de manger ?",
              heb: "האם חותך לאלתר?",
              yes: {
                label: "PERMIS selon la majorité",
                heb: "מותר לרוב הפוסקים",
                status: "permitted",
                source: "רשב\"א, ר\"ן, ב\"י: ירק הראוי לאכילה מותר לחתכו לאלתר",
                sourceFr: "Rashba, Ran, Beit Yossef : un légume comestible cru peut être coupé immédiatement"
              },
              no: {
                label: "INTERDIT selon Rema / débat",
                heb: "לכתחילה אסור",
                status: "machloket",
                source: "שו\"ע, מ\"ב: אסור לחתוך ירק דק דק לאחר זמן. רשב\"א: שרי רק לאלתר",
                sourceFr: "Choul. Aroukh, M.B. : interdit de couper finement pour plus tard. Rashba : permis seulement immédiatement"
              }
            },
            no: {
              label: "INTERDIT bibliquement selon Rema",
              heb: "אסור מן התורה — רמ\"א",
              status: "forbidden",
              source: "רמ\"א: כל ירק שהדרך לחותכו דק — אסור. תוס': דוקא דק מאד",
              sourceFr: "Rema : tout légume habituellement coupé fin est interdit. Tossfot : seulement très finement"
            }
          }
        }
      },
      no: {
        label: "PERMIS selon tous",
        heb: "מותר — גדולות הרבה",
        status: "permitted",
        source: "כל הפוסקים: חתיכות גדולות — אין בהן משום טוחן",
        sourceFr: "Tous les décisionnaires : les grands morceaux ne relèvent pas de la loi de meulage"
      }
    }
  },
  {
    id: "outil",
    title: "ב. כלי המיוחד לטחינה",
    titleFr: "Utilisation d'un ustensile de broyage",
    description: "Y a-t-il une différence selon l'ustensile utilisé ?",
    root: {
      question: "Quel ustensile utilise-t-il ?",
      heb: "באיזה כלי משתמש?",
      yes: null,
      no: null,
      choices: [
        {
          label: "Main ou couteau ordinaire",
          heb: "יד או סכין רגיל",
          next: {
            question: "Coupe-t-il immédiatement avant de manger ?",
            heb: "לאלתר?",
            yes: {
              label: "PERMIS",
              heb: "מותר",
              status: "permitted",
              source: "רשב\"א, רמ\"א, מ\"ב: סכין — מותר לחתוך לאלתר",
              sourceFr: "Rashba, Rema, M.B. : couteau ordinaire — permis immédiatement"
            },
            no: {
              label: "INTERDIT",
              heb: "אסור",
              status: "forbidden",
              source: "שו\"ע: אסור לאחר זמן",
              sourceFr: "Choul. Aroukh : interdit pour plus tard"
            }
          }
        },
        {
          label: "Râpe (פומפיה)",
          heb: "פומפיה",
          next: {
            label: "INTERDIT bibliquement — même immédiatement",
            heb: "אסור מן התורה אפילו לאלתר",
            status: "forbidden",
            source: "מ\"ב, ריב\"ש, גר\"א: כלי המיוחד לטחינה — אסור אפילו לאלתר",
            sourceFr: "M.B., Rivach, Gr\"a : ustensile spécialement prévu pour le broyage — interdit même immédiatement"
          }
        },
        {
          label: "Mortier (מכתשת)",
          heb: "מכתשת",
          next: {
            label: "INTERDIT — sauf 'tohen ahar tohen'",
            heb: "אסור — חוץ מטוחן אחר טוחן",
            status: "forbidden",
            source: "שו\"ע: אין כותשים מלח במדוך. אבל מלח שנטחן — מותר לפררו בסכין",
            sourceFr: "Choul. Aroukh : on ne pile pas le sel dans le mortier. Mais le sel déjà moulu — on peut l'émietter au couteau"
          }
        }
      ]
    }
  },
  {
    id: "tohen-ahar",
    title: "ג. טוחן אחר טוחן",
    titleFr: "Moudre après avoir déjà moulu",
    description: "Un aliment qui a déjà subi un broyage peut-il être re-broyé ?",
    root: {
      question: "L'aliment a-t-il déjà subi un broyage complet (טחינה ראשונה) ?",
      heb: "האם עבר טחינה ראשונה שלמה?",
      yes: {
        question: "L'effet du premier broyage a-t-il été annulé (ex : fonte du métal) ?",
        heb: "האם בוטלה הטחינה הראשונה?",
        yes: {
          label: "INTERDIT — comme un premier broyage",
          heb: "אסור — כטחינה ראשונה",
          status: "forbidden",
          source: "שביתת השבת, חזו\"א: אם בטלה הטחינה — אסור לחזור לטחון",
          sourceFr: "Chavitat HaShabbat, Hazon Ish : si le premier broyage est annulé — interdit de re-broyer"
        },
        no: {
          question: "Utilise-t-il un ustensile spécialement prévu pour broyer ?",
          heb: "האם משתמש בכלי המיוחד לטחינה?",
          yes: {
            label: "INTERDIT (uvdin d'hol)",
            heb: "אסור — עובדין דחול",
            status: "forbidden",
            source: "שו\"ע, מ\"ב: אסור לפרר במכתשת אפילו מלח שנטחן",
            sourceFr: "Choul. Aroukh, M.B. : interdit d'émietter dans un mortier même du sel déjà moulu"
          },
          no: {
            label: "PERMIS — 'tohen ahar tohen'",
            heb: "מותר — אין טוחן אחר טוחן",
            status: "permitted",
            source: "רשב\"ם, סמ\"ג, ר\"ן, רמ\"א: מותר לפרר לחם, עוגה, ביסקוויט, מצה, מלח, סוכר — ביד או בסכין",
            sourceFr: "Rachbam, Sema\"g, Ran, Rema : permis d'émietter pain, gâteau, biscuit, matsa, sel, sucre — à la main ou au couteau"
          }
        }
      },
      no: {
        question: "L'aliment a-t-il beaucoup ramolli grâce à la cuisson ?",
        heb: "האם נתרכך מאד ע\"י בישול?",
        yes: {
          label: "PERMIS selon la majorité",
          heb: "מותר — לרוב הפוסקים",
          status: "permitted",
          source: "רמב\"ם, שש\"כ, ארחות שבת: פרי שנתבשל ונתרכך — מותר לרסקו. אסור בכלי מיוחד",
          sourceFr: "Rambam, SSH\"K, Orhot Shabbat : fruit cuit et bien ramolli — permis de l'écraser. Interdit avec un ustensile spécialisé",
          nuance: "Exception : avocat, banane (ramollis naturellement) = INTERDIT selon Orhot Shabbat"
        },
        no: {
          label: "INTERDIT",
          heb: "אסור",
          status: "forbidden",
          source: "כל הפוסקים: פרי שלא נטחן ולא נתרכך ע\"י בישול — אסור לרסקו",
          sourceFr: "Tous les décisionnaires : fruit non broyé et non ramolli par cuisson — interdit de l'écraser"
        }
      }
    }
  },
  {
    id: "zekenim",
    title: "ד. חיתוך לפני זקנים וקטנים",
    titleFr: "Couper pour personnes âgées / enfants",
    description: "Couper pour quelqu'un qui ne peut pas manger sans découpe — débat Hazon Ish vs Peri Megadim",
    root: {
      question: "La personne peut-elle manger l'aliment sans découpe ?",
      heb: "האם יכול לאכול בלי חיתוך?",
      yes: {
        question: "Coupe-t-il immédiatement avant de manger ?",
        heb: "האם חותך לאלתר?",
        yes: {
          label: "PERMIS selon tous",
          heb: "מותר לכולי עלמא",
          status: "permitted",
          source: "מ\"א, פמ\"ג, גר\"א: מותר לחתוך לאלתר למי שיכול לאכול בלא חיתוך",
          sourceFr: "M\"A, PMG, Gr\"a : permis de couper immédiatement pour quelqu'un qui peut manger sans découpe"
        },
        no: {
          label: "INTERDIT",
          heb: "אסור",
          status: "forbidden",
          source: "שו\"ע: אסור לחתוך לאחר זמן",
          sourceFr: "Choul. Aroukh : interdit de couper pour plus tard"
        }
      },
      no: {
        question: "Coupe-t-il immédiatement avant de manger ?",
        heb: "האם חותך לאלתר?",
        yes: {
          label: "DÉBAT : Hazon Ish vs Peri Megadim",
          heb: "מחלוקת — חזו\"א אוסר, פמ\"ג מתיר",
          status: "machloket",
          source: "חזו\"א: אסור — למי שאינו יכול לאכול בלי חיתוך חשיב טוחן אפילו לאלתר. פמ\"ג: אין חילוק — מותר לאלתר",
          sourceFr: "Hazon Ish : interdit — pour quelqu'un incapable de manger sans découpe, c'est considéré comme du broyage même immédiatement. Peri Megadim : pas de distinction — permis immédiatement"
        },
        no: {
          label: "INTERDIT selon tous",
          heb: "אסור לכולי עלמא",
          status: "forbidden",
          source: "כל הפוסקים: אסור לחתוך לאחר זמן",
          sourceFr: "Tous les décisionnaires : interdit de couper pour plus tard"
        }
      }
    }
  }
];

function StatusBadge({ status }) {
  const config = {
    permitted: { bg: COLORS.permitted, border: COLORS.permittedLight, text: "#7ddc72", label: "מותר • PERMIS" },
    forbidden: { bg: COLORS.forbidden, border: COLORS.forbiddenLight, text: "#e87070", label: "אסור • INTERDIT" },
    machloket: { bg: COLORS.machloket, border: COLORS.machloketLight, text: "#7ab0e8", label: "מחלוקת • DÉBAT" },
  };
  const c = config[status];
  return (
    <span style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: 4,
      border: `1px solid ${c.border}`,
      background: c.bg,
      color: c.text,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: 1,
      fontFamily: "monospace"
    }}>{c.label}</span>
  );
}

function NodeCard({ node, depth = 0 }) {
  const [choice, setChoice] = useState(null);

  if (!node) return null;

  // Terminal node
  if (node.status) {
    return (
      <div style={{
        background: COLORS.node,
        border: `1px solid ${node.status === "permitted" ? COLORS.permittedLight : node.status === "forbidden" ? COLORS.forbiddenLight : COLORS.machloketLight}`,
        borderRadius: 10,
        padding: "16px 20px",
        marginTop: 12,
        boxShadow: `0 0 20px ${node.status === "permitted" ? "#2d5a2720" : node.status === "forbidden" ? "#5a1a1a20" : "#2a3d5a20"}`
      }}>
        <div style={{ marginBottom: 8 }}><StatusBadge status={node.status} /></div>
        <div style={{ color: COLORS.goldLight, fontSize: 15, fontWeight: 700, marginBottom: 4, direction: "rtl", textAlign: "right" }}>{node.heb}</div>
        <div style={{ color: COLORS.text, fontSize: 13, marginBottom: 8 }}>{node.label}</div>
        {node.nuance && (
          <div style={{ color: COLORS.goldLight, fontSize: 12, fontStyle: "italic", marginBottom: 8, padding: "6px 10px", background: "#c9a84c15", borderRadius: 4, borderLeft: `3px solid ${COLORS.gold}` }}>
            ⚠️ {node.nuance}
          </div>
        )}
        <div style={{ marginTop: 8, padding: "8px 12px", background: "#ffffff08", borderRadius: 6, borderLeft: `2px solid ${COLORS.goldDark}` }}>
          <div style={{ color: COLORS.textDim, fontSize: 11, marginBottom: 3 }}>מקורות • Sources :</div>
          <div style={{ color: COLORS.textDim, fontSize: 11, direction: "rtl", textAlign: "right", marginBottom: 4 }}>{node.source}</div>
          <div style={{ color: COLORS.textDim, fontSize: 11, fontStyle: "italic" }}>{node.sourceFr}</div>
        </div>
      </div>
    );
  }

  // Multi-choice node
  if (node.choices) {
    return (
      <div style={{ marginTop: 12 }}>
        <div style={{
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 10,
          padding: "16px 20px",
        }}>
          <div style={{ color: COLORS.gold, fontSize: 13, marginBottom: 4, direction: "rtl", textAlign: "right" }}>{node.heb}</div>
          <div style={{ color: COLORS.text, fontSize: 14, fontWeight: 600, marginBottom: 14 }}>❓ {node.question}</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {node.choices.map((c, i) => (
              <button
                key={i}
                onClick={() => setChoice(choice === i ? null : i)}
                style={{
                  padding: "8px 16px",
                  background: choice === i ? COLORS.goldDark : "#ffffff10",
                  border: `1px solid ${choice === i ? COLORS.gold : COLORS.border}`,
                  borderRadius: 6,
                  color: choice === i ? COLORS.goldLight : COLORS.textDim,
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: choice === i ? 700 : 400,
                  transition: "all 0.2s",
                  textAlign: "left"
                }}
              >
                <div>{c.label}</div>
                <div style={{ fontSize: 11, direction: "rtl", opacity: 0.8 }}>{c.heb}</div>
              </button>
            ))}
          </div>
        </div>
        {choice !== null && (
          <div style={{ paddingLeft: 24, borderLeft: `2px solid ${COLORS.goldDark}`, marginTop: 4 }}>
            <NodeCard node={node.choices[choice].next} depth={depth + 1} />
          </div>
        )}
      </div>
    );
  }

  // Question node (yes/no)
  return (
    <div style={{ marginTop: 12 }}>
      <div style={{
        background: COLORS.card,
        border: `1px solid ${COLORS.border}`,
        borderRadius: 10,
        padding: "16px 20px",
      }}>
        <div style={{ color: COLORS.gold, fontSize: 12, marginBottom: 4, direction: "rtl", textAlign: "right" }}>{node.heb}</div>
        <div style={{ color: COLORS.text, fontSize: 14, fontWeight: 600, marginBottom: 14 }}>❓ {node.question}</div>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => setChoice(choice === "yes" ? null : "yes")}
            style={{
              padding: "8px 24px",
              background: choice === "yes" ? "#2d5a27" : "#ffffff10",
              border: `1px solid ${choice === "yes" ? COLORS.permittedLight : COLORS.border}`,
              borderRadius: 6,
              color: choice === "yes" ? "#7ddc72" : COLORS.textDim,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 700,
              transition: "all 0.2s"
            }}
          >✓ כן / OUI</button>
          <button
            onClick={() => setChoice(choice === "no" ? null : "no")}
            style={{
              padding: "8px 24px",
              background: choice === "no" ? "#5a1a1a" : "#ffffff10",
              border: `1px solid ${choice === "no" ? COLORS.forbiddenLight : COLORS.border}`,
              borderRadius: 6,
              color: choice === "no" ? "#e87070" : COLORS.textDim,
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 700,
              transition: "all 0.2s"
            }}
          >✗ לא / NON</button>
        </div>
      </div>
      {choice && (
        <div style={{ paddingLeft: 24, borderLeft: `2px solid ${COLORS.goldDark}`, marginTop: 4 }}>
          <NodeCard node={node[choice]} depth={depth + 1} />
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeTree, setActiveTree] = useState(0);

  const tree = trees[activeTree];

  return (
    <div style={{
      minHeight: "100vh",
      background: COLORS.bg,
      color: COLORS.text,
      fontFamily: "'Georgia', serif",
      padding: "0 0 60px 0"
    }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(180deg, #1a1510 0%, ${COLORS.bg} 100%)`,
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "32px 24px 24px",
        textAlign: "center"
      }}>
        <div style={{
          fontSize: 11,
          letterSpacing: 4,
          color: COLORS.textDim,
          marginBottom: 8,
          textTransform: "uppercase"
        }}>הלכה משרשה • חוברת נ״ט</div>
        <h1 style={{
          fontSize: 28,
          color: COLORS.goldLight,
          margin: 0,
          fontWeight: 400,
          letterSpacing: 1
        }}>מְלֶאכֶת טוֹחֵן</h1>
        <div style={{ color: COLORS.textDim, fontSize: 15, marginTop: 6 }}>
          Arbres décisionnels interactifs — Lois du meulage le Chabbat
        </div>
        <div style={{
          marginTop: 12,
          padding: "8px 16px",
          background: "#c9a84c15",
          border: `1px solid ${COLORS.goldDark}`,
          borderRadius: 6,
          display: "inline-block",
          fontSize: 12,
          color: COLORS.gold
        }}>
          ⚠️ Ces arbres sont un outil d'étude. Toute question pratique requiert la consultation d'un Posek qualifié.
        </div>
      </div>

      {/* Tab navigation */}
      <div style={{
        display: "flex",
        gap: 0,
        padding: "0 16px",
        borderBottom: `1px solid ${COLORS.border}`,
        overflowX: "auto",
        background: COLORS.card
      }}>
        {trees.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setActiveTree(i)}
            style={{
              padding: "14px 16px",
              background: "transparent",
              border: "none",
              borderBottom: `3px solid ${activeTree === i ? COLORS.gold : "transparent"}`,
              color: activeTree === i ? COLORS.goldLight : COLORS.textDim,
              cursor: "pointer",
              fontSize: 12,
              fontWeight: activeTree === i ? 700 : 400,
              whiteSpace: "nowrap",
              transition: "all 0.2s",
              fontFamily: "inherit"
            }}
          >
            <div style={{ direction: "rtl" }}>{t.title}</div>
            <div style={{ fontSize: 10, marginTop: 2, opacity: 0.8 }}>{t.titleFr}</div>
          </button>
        ))}
      </div>

      {/* Tree content */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 16px" }}>
        <div style={{
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 12,
          padding: "16px 20px",
          marginBottom: 20
        }}>
          <div style={{ color: COLORS.goldLight, fontSize: 16, fontWeight: 700, marginBottom: 4, direction: "rtl", textAlign: "right" }}>{tree.title}</div>
          <div style={{ color: COLORS.textDim, fontSize: 13 }}>{tree.description}</div>
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          {[
            { status: "permitted", label: "Permis" },
            { status: "forbidden", label: "Interdit" },
            { status: "machloket", label: "Débat halakhique" }
          ].map(l => (
            <div key={l.status} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <StatusBadge status={l.status} />
            </div>
          ))}
        </div>

        <NodeCard node={tree.root} />

        {/* Posskim summary */}
        <div style={{
          marginTop: 32,
          padding: "16px 20px",
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 10,
          borderLeft: `3px solid ${COLORS.goldDark}`
        }}>
          <div style={{ color: COLORS.gold, fontSize: 13, fontWeight: 700, marginBottom: 12 }}>
            📚 פוסקים עיקריים • Autorités halakhiques citées
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              ["רשב\"א — Rashba", "Permis de couper לאלתר"],
              ["רמב\"ם — Rambam", "Interdit seulement לבישול"],
              ["ר\"א — Rosh", "Pas de meulage dans les aliments"],
              ["תוס' — Tossfot", "Interdit seulement la בסילקא"],
              ["רמ\"א — Rema", "Suit le Rashba לאלתר"],
              ["מ\"ב — Mishna Brura", "Recommande grands morceaux"],
              ["חזו\"א — Hazon Ish", "Stricte, interdit pour les invalides"],
              ["אגר\"מ — Igrot Moshe", "Permis tranches fines, strips débat"],
            ].map(([name, desc]) => (
              <div key={name} style={{ padding: "8px 10px", background: "#ffffff05", borderRadius: 6 }}>
                <div style={{ color: COLORS.goldLight, fontSize: 12, fontWeight: 700, direction: "rtl" }}>{name}</div>
                <div style={{ color: COLORS.textDim, fontSize: 11, marginTop: 2 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
