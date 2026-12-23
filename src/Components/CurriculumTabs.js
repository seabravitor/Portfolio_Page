import React, { useState, useEffect, useRef } from 'react';
import { withRouter } from 'react-router-dom';
import Work from './Work';
import Academic from './Academic';
import Additional from './Additional';

const tabs = [
    { id: 'work', label: 'Professional Career', short: 'Work', Panel: Work },
    { id: 'academic', label: 'Academic History', short: 'Academic', Panel: Academic },
    { id: 'additional', label: 'Skills & Certificates', short: 'Skills', Panel: Additional },
];
const n = tabs.length;

// "#academic" -> 1, anything unknown -> 0
const indexFromHash = (hash) => Math.max(0, tabs.findIndex((t) => `#${t.id}` === hash));

// Position on the wheel: -1 = left, 0 = centre, 1 = right (wraps around)
const offsetOf = (i, index) => ((i - index + 1 + n * 2) % n) - 1;

// Moving one step to the right = content rolls in from below, otherwise from above
const directionBetween = (from, to) => ((to - from + n) % n === 1 ? 'forward' : 'back');

// Splits a title into letters so CSS can bend the word along an arc.
// --c = distance of the letter from the middle of the word (…-2, -1, 0, 1, 2…)
function Letters({ text }) {
    const chars = Array.from(text);
    const mid = (chars.length - 1) / 2;
    return (
        <>
            {chars.map((ch, k) => (
                <span key={k} className="ch" style={{ '--c': k - mid }} aria-hidden="true">
                    {ch === ' ' ? '\u00A0' : ch}
                </span>
            ))}
        </>
    );
}

function CurriculumTabs({ location }) {
    const [view, setView] = useState({ index: indexFromHash(location.hash), direction: 'forward' });
    const touchX = useRef(null);

    // Follow the address (nav dropdown links like /resume#academic)
    useEffect(() => {
        if (!location.hash) return;
        const next = indexFromHash(location.hash);
        setView((prev) => (prev.index === next ? prev : { index: next, direction: directionBetween(prev.index, next) }));
    }, [location.key, location.hash]);

    const select = (next) => {
        if (next === view.index) return;
        setView({ index: next, direction: directionBetween(view.index, next) });
        // Update the address bar without going through the router
        window.history.replaceState(window.history.state, '', `${location.pathname}${location.search}#${tabs[next].id}`);
    };

    const step = (dir) => (view.index + dir + n) % n;

    // Left / Right arrows move between tabs (keyboard accessibility)
    const onKeyDown = (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const next = step(e.key === 'ArrowRight' ? 1 : -1);
        select(next);
        const button = document.getElementById(`tab-${tabs[next].id}`);
        if (button) button.focus();
    };

    // Swipe left / right on touch screens
    const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
    const onTouchEnd = (e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) select(step(dx < 0 ? 1 : -1));
    };

    const active = tabs[view.index];
    const Panel = active.Panel;

    return (
        <div className="curriculum-tabs">
            <div className="tab-wrap">
            <div className="tab-underline" aria-hidden="true"></div>

                <div
                    className="tab"
                    role="tablist"
                    aria-label="Curriculum sections"
                    onKeyDown={onKeyDown}
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                >
                    {tabs.map((tab, i) => (
                        <button
                            key={tab.id}
                            id={`tab-${tab.id}`}
                            role="tab"
                            type="button"
                            className="tab-item"
                            data-offset={offsetOf(i, view.index)}
                            aria-label={tab.label}
                            aria-selected={view.index === i}
                            aria-controls={`panel-${tab.id}`}
                            tabIndex={view.index === i ? 0 : -1}
                            onClick={() => select(i)}
                        >
                            <span className="tab-full"><Letters text={tab.label} /></span>
                            <span className="tab-short"><Letters text={tab.short} /></span>
                        </button>
                    ))}
                </div>
                <div className="tab-underline" aria-hidden="true"></div>
            </div>

            <div
                key={active.id}
                id={`panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${active.id}`}
                className={`tab-panel ${view.direction}`}
            >
                <Panel />
            </div>
        </div>
    );
}

export default withRouter(CurriculumTabs);