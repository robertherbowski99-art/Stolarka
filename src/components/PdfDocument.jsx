import { forwardRef } from 'react'
import { formatPLN } from '../utils/calculations'

/**
 * Sformatowany dokument wyceny A4 (szer. 794px ≈ A4 @96dpi).
 * Renderowany poza ekranem i rasteryzowany do PDF (patrz utils/pdf.js).
 * Używa stylów inline dla przewidywalnego renderu w html2canvas.
 */

const C = {
  wood: '#8f5d38',
  woodDark: '#5f3e2c',
  woodLight: '#faf6f1',
  ink: '#1c1917',
  gray: '#57534e',
  grayLight: '#a8a29e',
  border: '#e7e5e4',
  rowAlt: '#faf9f8',
}

const PdfDocument = forwardRef(function PdfDocument(
  { company, client, quote, quoteNumber, dateStr },
  ref,
) {
  const { sets, grandTotal, variants } = quote
  const multi = sets.length > 1

  return (
    <div
      ref={ref}
      style={{
        width: '794px',
        boxSizing: 'border-box',
        padding: '48px',
        background: '#ffffff',
        color: C.ink,
        fontFamily: 'Inter, Arial, Helvetica, sans-serif',
        fontSize: '13px',
        lineHeight: 1.5,
      }}
    >
      {/* Nagłówek: logo + dane firmy */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '24px',
          paddingBottom: '20px',
          borderBottom: `2px solid ${C.wood}`,
        }}
      >
        <div style={{ minHeight: '56px', display: 'flex', alignItems: 'center' }}>
          {company.logo ? (
            <img
              src={company.logo}
              alt=""
              style={{ maxHeight: '72px', maxWidth: '220px', objectFit: 'contain' }}
            />
          ) : (
            <div style={{ fontSize: '20px', fontWeight: 700, color: C.woodDark }}>
              {company.name || 'Warsztat stolarski'}
            </div>
          )}
        </div>
        <div style={{ textAlign: 'right', fontSize: '12px', color: C.gray }}>
          {company.logo && (
            <div style={{ fontWeight: 700, fontSize: '15px', color: C.ink }}>
              {company.name}
            </div>
          )}
          {company.address && <div>{company.address}</div>}
          {company.phone && <div>tel. {company.phone}</div>}
          {company.nip && <div>NIP: {company.nip}</div>}
        </div>
      </div>

      {/* Tytuł + numer i data */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: '24px',
          marginBottom: '20px',
        }}
      >
        <div>
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: C.wood,
              fontWeight: 600,
            }}
          >
            Wycena mebli na wymiar
          </div>
          <div style={{ fontSize: '30px', fontWeight: 700, color: C.ink }}>
            WYCENA
          </div>
        </div>
        <div style={{ textAlign: 'right', fontSize: '12px', color: C.gray }}>
          <div>
            <span style={{ color: C.grayLight }}>Nr: </span>
            <strong style={{ color: C.ink }}>{quoteNumber}</strong>
          </div>
          <div>
            <span style={{ color: C.grayLight }}>Data: </span>
            {dateStr}
          </div>
        </div>
      </div>

      {/* Dane klienta */}
      <div
        style={{
          background: C.woodLight,
          borderRadius: '8px',
          padding: '14px 18px',
          marginBottom: '24px',
        }}
      >
        <div
          style={{
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: C.wood,
            fontWeight: 600,
            marginBottom: '4px',
          }}
        >
          Wycena dla
        </div>
        <div style={{ fontSize: '15px', fontWeight: 700 }}>{client.fullName}</div>
        {client.address && <div style={{ color: C.gray }}>{client.address}</div>}
        {client.phone && <div style={{ color: C.gray }}>tel. {client.phone}</div>}
      </div>

      {/* Rozbicie kosztów — osobna sekcja per zestaw */}
      {sets.map((set, si) => (
        <div key={set.id ?? si} style={{ marginBottom: '20px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '8px',
            }}
          >
            {multi && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '20px',
                  height: '20px',
                  borderRadius: '5px',
                  background: C.woodDark,
                  color: '#fff',
                  fontSize: '11px',
                  fontWeight: 700,
                }}
              >
                {si + 1}
              </span>
            )}
            <span style={{ fontSize: '14px', fontWeight: 700, color: C.ink }}>
              {set.name}
            </span>
          </div>
          <table
            style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}
          >
            <thead>
              <tr style={{ background: C.woodDark, color: '#ffffff' }}>
                <th style={{ textAlign: 'left', padding: '8px 12px', fontWeight: 600 }}>
                  Pozycja
                </th>
                <th style={{ textAlign: 'left', padding: '8px 12px', fontWeight: 600 }}>
                  Wyliczenie
                </th>
                <th style={{ textAlign: 'right', padding: '8px 12px', fontWeight: 600 }}>
                  Kwota
                </th>
              </tr>
            </thead>
            <tbody>
              {set.breakdown.map((item, i) => (
                <tr
                  key={item.key}
                  style={{
                    background: i % 2 === 1 ? C.rowAlt : '#ffffff',
                    borderBottom: `1px solid ${C.border}`,
                  }}
                >
                  <td style={{ padding: '8px 12px', fontWeight: 600 }}>
                    {item.label}
                  </td>
                  <td style={{ padding: '8px 12px', color: C.gray }}>
                    {item.detail}
                  </td>
                  <td
                    style={{
                      padding: '8px 12px',
                      textAlign: 'right',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {formatPLN(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ background: C.woodLight }}>
                <td
                  colSpan={2}
                  style={{
                    padding: '9px 12px',
                    fontWeight: 700,
                    fontSize: '13px',
                    borderTop: `1.5px solid ${C.wood}`,
                  }}
                >
                  Suma zestawu
                </td>
                <td
                  style={{
                    padding: '9px 12px',
                    textAlign: 'right',
                    fontWeight: 700,
                    fontSize: '13px',
                    color: C.woodDark,
                    borderTop: `1.5px solid ${C.wood}`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {formatPLN(set.netTotal)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      ))}

      {/* Suma całkowita */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: C.woodDark,
          color: '#fff',
          borderRadius: '8px',
          padding: '12px 18px',
        }}
      >
        <span style={{ fontSize: '15px', fontWeight: 700 }}>
          {multi ? 'SUMA CAŁKOWITA' : 'SUMA netto'}
        </span>
        <span style={{ fontSize: '18px', fontWeight: 800, whiteSpace: 'nowrap' }}>
          {formatPLN(grandTotal)}
        </span>
      </div>

      {/* Warianty cenowe */}
      <div
        style={{
          fontSize: '13px',
          fontWeight: 700,
          margin: '28px 0 10px',
          color: C.ink,
        }}
      >
        Warianty cenowe
      </div>
      <div style={{ display: 'flex', gap: '12px' }}>
        {variants.map((v) => {
          const isStandard = v.key === 'standard'
          return (
            <div
              key={v.key}
              style={{
                flex: 1,
                border: `1.5px solid ${isStandard ? C.wood : C.border}`,
                borderRadius: '8px',
                padding: '14px',
                background: isStandard ? C.woodLight : '#ffffff',
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: C.gray,
                  fontWeight: 600,
                }}
              >
                {v.label}
              </div>
              <div
                style={{
                  fontSize: '19px',
                  fontWeight: 700,
                  color: C.ink,
                  margin: '4px 0 6px',
                  whiteSpace: 'nowrap',
                }}
              >
                {formatPLN(v.price)}
              </div>
              <div style={{ fontSize: '11px', color: C.gray, lineHeight: 1.4 }}>
                {v.description}
              </div>
            </div>
          )
        })}
      </div>

      {/* Stopka */}
      <div
        style={{
          marginTop: '32px',
          paddingTop: '14px',
          borderTop: `1px solid ${C.border}`,
          fontSize: '10px',
          color: C.grayLight,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>Wycena nr {quoteNumber} · {company.name}</span>
        <span>
          Ceny orientacyjne, netto. Dokument ważny 30 dni od daty wystawienia.
        </span>
      </div>
    </div>
  )
})

export default PdfDocument
