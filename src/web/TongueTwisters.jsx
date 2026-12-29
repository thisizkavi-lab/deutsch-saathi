import { useRef, useState } from 'react'
import { useFoundationLanguage } from './useFoundationLanguage'
import { TheoryAudioSample } from './FoundationContent'
import { twisterCards, twisterLevels, twisterAudioSource, twisterAudioClip, twisterAudioGroups } from './twisterCollection'

function AudioChoice({ text, active, disabled, onClick, listenLabel }) {
  return <button type="button" className="tt-audio-choice" aria-pressed={active} disabled={disabled} onClick={onClick} aria-label={listenLabel}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m11 5-6 4H2v6h3l6 4V5Z" /><path d="M15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14" />
    </svg>
    <span lang="de">{text}</span>
  </button>
}

// Carefully authored **keyword** emphasis, rendered as React text (never HTML injection).
function emphasizeReason(copy, mark = false) {
  return copy.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, index) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={index}>{mark ? <mark className="tt-intro-highlight">{part.slice(2, -2)}</mark> : part.slice(2, -2)}</strong>
      : part,
  )
}

// Preserve the original teaching copy; highlight only the authored key expressions.
// Quoted expressions get separate background marks, not a different text color.
function highlightStudyReason(copy) {
  return copy.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, index) => {
    if (!part.startsWith('**') || !part.endsWith('**')) return part
    const highlighted = part.slice(2, -2)
    const quotedParts = highlighted.split(/(“[^”]+”|「[^」]+」)/g)
    const hasQuotes = quotedParts.some((piece) => piece.startsWith('“') || piece.startsWith('「'))
    if (!hasQuotes) return <mark className="tt-reader-mark" key={index}>{highlighted}</mark>
    return <span key={index}>{quotedParts.map((piece, pieceIndex) =>
      piece.startsWith('“') || piece.startsWith('「')
        ? <mark className="tt-reader-mark" key={pieceIndex}>{piece}</mark>
        : piece
    )}</span>
  })
}

// A readable, actual tongue twister serves as the title, not an arbitrary nickname.
// Long rhymes use their opening line; long one-line twisters use the first clause.
function twisterHeading(phrase) {
  const firstLine = phrase.trim().split('\n')[0].trim()
  if (firstLine.length <= 76) return firstLine
  const comma = firstLine.indexOf(',')
  if (comma > 18 && comma <= 76) return firstLine.slice(0, comma + 1)
  const words = firstLine.slice(0, 76)
  return words.replace(/\s+\S*$/, '') + '…'
}

const introduction = {
  en: [
    'A German **Zungenbrecher** ("tongue breaker") puts tricky mouth transitions right next to each other — like **Milch macht** (front ch → back ch) or **Blaukraut / Brautkleid** (l → throat r). Theatre schools and speech therapists use these classics to train oral muscle memory.',
    "**The goal isn't speed — it's clarity.** Start slowly and slightly exaggerate your lips and tongue so you feel every position. Move up to normal speed only once every sound lands cleanly.",
    "We chose **13 traditional German classics** that together cover every sound and mouth muscle new for a Nepali speaker: **ü, ö, ä, ich/ach, throat r, w/v/f, pf, z, kn**, and **sch-clusters**. Listen here, then build each one chunk by chunk in **Practice**.",
  ],
  ne: [
    '**Zungenbrecher** ("जिब्रो भाँच्ने") जर्मन अभिनय र वाक्-शिक्षा (Sprecherziehung) मा प्रयोग हुने परम्परागत अभ्यास हुन्। यिनले गाह्रा आवाजलाई नजिकै राख्छन् — जस्तै **Milch macht** (अगाडिको ch → घाँटीको ch) वा **Blaukraut / Brautkleid** (l → घाँटीको r)।',
    '**लक्ष्य छिटो बोल्नु होइन, स्पष्टता र मुखको muscle memory बनाउनु हो।** पहिले एकदम बिस्तारै र ओठ-जिब्रो अलि बढाएर बोल्नुहोस्, ताकि हरेक आवाजको स्थान महसुस होस्। सबै आवाज सफा बसेपछि मात्र सामान्य गतिमा जानुहोस्।',
    'नेपाली बोल्नेका लागि नयाँ सबै जर्मन आवाज र मुखका मांसपेशी समेट्ने **१३ वटा परम्परागत जर्मन Zungenbrecher** छानिएका छन्: **ü, ö, ä, ich/ach, घाँटीको r, w/v/f, pf, z, kn** र **sch-संयुक्त व्यञ्जन**। यहाँ पूरै सुन्नुहोस्; **अभ्यास** मा टुक्रा-टुक्रा जोड्दै बोल्नुहोस्।',
  ],
}

export function TongueTwisterStudy() {
  const { language, t } = useFoundationLanguage()
  const ja = language === 'ja'
  const paragraphs = introduction[language] ?? introduction.en
  return (
    <div className="tt-study">
      <section className="tt-intro" id="tt-intro">
        <img className="tt-hero-art" src={`${import.meta.env.BASE_URL}assets/illustrations/tongue-twister-warmup.svg`} alt={ja ? '早口言葉を練習している人のイラスト' : t('A playful tongue-twister illustration')} />
        <div className="tt-copy">
          {paragraphs.map((paragraph, index) => <p key={index}>{emphasizeReason(paragraph, index === 1)}</p>)}
        </div>
      </section>
      <section className="tt-library" id="tt-collection">
        <h2 className="tt-library-title">
          <span lang="de">Zungenbrecher</span>
          <span className="tt-title-support" lang={language}>{language === 'ne' ? 'जिब्रो फसाउने वाक्य' : 'Tongue Twisters'}</span>
        </h2>
        {twisterLevels.map(level => (
          <section className="tt-level" key={level.number}>
            <header className="tt-level-heading">
              <span>{['ja', 'en'].includes(language) ? `LEVEL ${level.number}` : t('Level {number}', { number: level.number })}</span>
              <h3 className="tt-level-title">
                <span lang="de">{level.de}</span>
                <small lang={language}>{level[language] ?? level.en}</small>
              </h3>
            </header>
            <div className="tt-reader-list">
              {twisterCards.filter(item => item.level === level.number).map(item => (
                <article key={item.id} className={`tt-reader-entry${item.phrase.length > 165 ? ' tt-reader-long' : ''}`}>
                  <div className="tt-reader-entry-meta">
                    <span className="tt-reader-number">{item.number}</span>
                    <span className="tt-reader-rule" aria-hidden="true" />
                    <span className="tt-reader-target" lang="de">{item.target}</span>
                  </div>
                  <h4 className="tt-reader-phrase" lang="de">{item.phrase}</h4>
                  <p className="saathi-twister-gloss">{item.meaning[language] ?? item.meaning.en}</p>
                  <TheoryAudioSample phrase={item.phrase} target={item.title} src={twisterAudioSource(item)} readerControls preload="none" />
                  <aside className="tt-reader-notice" aria-label={ja ? '発音のヒント' : t('Pronunciation note')}>
                    <div className="tt-reader-notice-label">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 18h6M10 21h4M9 14c-1.8-1.2-3-3.1-3-5a6 6 0 0 1 12 0c0 1.9-1.2 3.8-3 5-.7.5-1 1.3-1 2h-4c0-.7-.3-1.5-1-2Z" />
                      </svg>
                      <span>{ja ? 'ここに注目' : t('Notice')}</span>
                    </div>
                    <p>{highlightStudyReason(item.why[language] ?? item.why.en)}</p>
                  </aside>
                </article>
              ))}
            </div>
          </section>
        ))}
      </section>
    </div>
  )
}

export function TongueTwisterPractice({ initialId }) {
  const { language, t } = useFoundationLanguage()
  const ja = language === 'ja'
  const [index, setIndex] = useState(Math.max(0, twisterCards.findIndex(card => card.id === initialId)))
  const [chunkIndex, setChunkIndex] = useState(0)
  const [delivery, setDelivery] = useState('careful')
  const [extraSelection, setExtraSelection] = useState(null)
  const [playRequest, setPlayRequest] = useState(0)
  const requestSequence = useRef(0)
  const item = twisterCards[index]
  const chunk = item.buildSteps[chunkIndex] || item.phrase
  const selection = extraSelection ?? { kind: 'practice', step: chunkIndex, delivery }
  const clip = twisterAudioClip(item, selection)
  const groups = twisterAudioGroups(item)
  const currentText = clip?.text ?? chunk
  const finalStep = chunkIndex === item.buildSteps.length - 1
  const selectionKey = `${item.id}:${selection.kind}:${selection.index ?? chunkIndex}:${selection.delivery ?? ''}`

  const selectStep = (step) => {
    setChunkIndex(step)
    setDelivery('careful')
    setExtraSelection(null)
    setPlayRequest(0)
  }

  const playExtra = (kind, extraIndex) => {
    setExtraSelection({ kind, index: extraIndex })
    setPlayRequest(++requestSequence.current)
  }

  // Two independent layers of navigation: chunks inside the current twister,
  // and full tongue twisters in the collection.
  const changeTwister = (delta) => {
    setIndex(current => Math.max(0, Math.min(twisterCards.length - 1, current + delta)))
    setChunkIndex(0)
    setDelivery('careful')
    setExtraSelection(null)
    setPlayRequest(0)
  }

  return (
    <section className="rf-practice tt-practice tt-practice-gallery">
      <nav className="tt-practice-topline" aria-label={ja ? '早口言葉の切り替え' : t('Browse tongue twisters')}>
        <button type="button" className="tt-top-previous" disabled={index === 0}
          onClick={() => changeTwister(-1)}>
          <span aria-hidden="true">←</span> <span>{ja ? '前へ' : t('Previous')}</span>
        </button>
        <span className="tt-collection-count" aria-label={ja ? `${twisterCards.length}個中${index + 1}個目` : t('{current} of {total}', { current: index + 1, total: twisterCards.length })}>
          {index + 1} <span aria-hidden="true">/</span> {twisterCards.length}
        </span>
        <button type="button" className="tt-top-next" disabled={index === twisterCards.length - 1}
          onClick={() => changeTwister(1)}>
          <span>{ja ? '次へ' : t('Next')}</span> <span aria-hidden="true">→</span>
        </button>
      </nav>

      <div className="tt-practice-center" key={item.id}>
        <h2 className={`tt-practice-name${twisterHeading(item.phrase).length > 65 ? ' tt-title-long' : ''}`} lang="de">
          {twisterHeading(item.phrase)}
        </h2>
        <div className="tt-practice-illustration saathi-twister-meaning">
          <span className="saathi-twister-target" lang="de">{item.target}</span>
          <p>{item.meaning[language] ?? item.meaning.en}</p>
        </div>
        <div className="tt-chunk-steps" role="group" aria-label={ja ? '練習の進み具合' : t('Practice steps')}>
          {item.buildSteps.map((_, step) => (
            <button
              type="button"
              key={step}
              className={step <= chunkIndex ? 'is-complete' : ''}
              aria-current={step === chunkIndex ? 'step' : undefined}
              aria-label={ja ? `部分${step + 1} / ${item.buildSteps.length}` : t('Part {number} of {total}', { number: step + 1, total: item.buildSteps.length })}
              title={ja ? `部分${step + 1}` : t('Part {number}', { number: step + 1 })}
              onClick={() => selectStep(step)}
            />
          ))}
        </div>
        <div className="tt-chunk-current" aria-live="polite">
          {extraSelection && <span className="tt-current-kind">{extraSelection.kind === 'focus'
            ? (ja ? '単語・短いフレーズ' : t('Focus word or phrase'))
            : (ja ? '日常のフレーズ' : t('Everyday example'))}</span>}
          <p className={currentText.length > 160 ? 'tt-chunk-long' : undefined} lang="de">{currentText}</p>
        </div>
        {extraSelection ? <button type="button" className="tt-return-step" onClick={() => {
          setExtraSelection(null)
          setPlayRequest(0)
        }}>{ja ? '部分の練習に戻る' : t('Back to practice step')}</button> : finalStep && (
          <div className="tt-delivery-choices" role="group" aria-label={ja ? '全文の読み方' : t('Full recording delivery')}>
            {['careful', 'natural'].map(value => <button type="button" key={value} aria-pressed={delivery === value} onClick={() => {
              setDelivery(value)
              setPlayRequest(0)
            }}>{value === 'careful' ? (ja ? 'ゆっくり' : t('Careful')) : (ja ? '自然な速さ' : t('Natural'))}</button>)}
          </div>
        )}
        <TheoryAudioSample
          key={item.id}
          phrase={currentText}
          target={item.target}
          src={clip?.src ?? null}
          selectionKey={selectionKey}
          playRequest={playRequest}
          compact
          navigation={{
            previousDisabled: chunkIndex === 0,
            onPrevious: () => selectStep(Math.max(0, chunkIndex - 1)),
            onNext: () => selectStep((chunkIndex + 1) % item.buildSteps.length),
            nextLabel: chunkIndex === item.buildSteps.length - 1 ? (ja ? '最初から' : t('Start again')) : (ja ? '次の部分' : t('Next chunk')),
            labelType: 'chunk'
          }}
        />
      </div>

      <aside className="tt-practice-idea" aria-label={ja ? '発音のヒント' : t('Pronunciation tip')}>
        <span className="tt-idea-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18h6M10 21h4M9 14c-1.8-1.2-3-3.1-3-5a6 6 0 0 1 12 0c0 1.9-1.2 3.8-3 5-.7.5-1 1.3-1 2h-4c0-.7-.3-1.5-1-2Z" />
          </svg>
        </span>
        <p>{emphasizeReason(item.why[language] ?? item.why.en)}</p>
      </aside>
      <div className="tt-extra-audio">
        <section aria-labelledby="tt-focus-title">
          <h3 id="tt-focus-title">{ja ? '単語・短いフレーズから練習' : t('Practice the words and short phrases')}</h3>
          <div className="tt-audio-choices">
            {groups.focusUnits.map((unit, extraIndex) => <AudioChoice
              key={unit.assetId} text={unit.text}
              active={extraSelection?.kind === 'focus' && extraSelection.index === extraIndex}
              disabled={!twisterAudioClip(item, { kind: 'focus', index: extraIndex })}
              listenLabel={t('Listen to: {phrase}', { phrase: unit.text })}
              onClick={() => playExtra('focus', extraIndex)}
            />)}
          </div>
        </section>
        <section aria-labelledby="tt-transfer-title">
          <h3 id="tt-transfer-title">{ja ? '日常のフレーズで試そう' : t('Try the sounds in everyday phrases')}</h3>
          <div className="tt-audio-choices tt-transfer-choices">
            {groups.transfer.map((unit, extraIndex) => <AudioChoice
              key={unit.assetId} text={unit.text}
              active={extraSelection?.kind === 'transfer' && extraSelection.index === extraIndex}
              disabled={!twisterAudioClip(item, { kind: 'transfer', index: extraIndex })}
              listenLabel={t('Listen to: {phrase}', { phrase: unit.text })}
              onClick={() => playExtra('transfer', extraIndex)}
            />)}
          </div>
        </section>
      </div>
    </section>
  )
}
