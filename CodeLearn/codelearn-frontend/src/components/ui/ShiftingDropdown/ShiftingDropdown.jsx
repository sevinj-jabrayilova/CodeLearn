import { useEffect, useState } from 'react';
import { ChevronDown, Code2, Globe, Braces, Cpu, BookOpen, UserPlus, Flame, Gem, ArrowRight, BarChart3, MessageCircle, FileText, Heart, Coffee } from 'lucide-react';
import './ShiftingDropdown.css';

/* ─── Tab content components ─── */

import { languageService } from '../../../services/languageService';

function Languages() {
    const [languages, setLanguages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        const fetchLanguages = async () => {
            try {
                const data = await languageService.getLanguages();
                if (isMounted) setLanguages(data);
            } catch (error) {
                console.error('Failed to fetch languages, using fallback', error);
                // TODO: use temporary fallback array if API is not available
                if (isMounted) {
                    setLanguages([
                        { name: 'C# / .NET', icon: 'Code2', badge: 'Popular' },
                        { name: 'JavaScript', icon: 'Braces' },
                        { name: 'Python', icon: 'Cpu' },
                        { name: 'Java', icon: 'Coffee' },
                    ]);
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        fetchLanguages();
        return () => { isMounted = false; };
    }, []);

    if (loading) {
        return (
            <div className="sdd-languages sdd-languages--loading">
                <div className="sdd-languages__skeleton" />
                <div className="sdd-languages__skeleton" />
                <div className="sdd-languages__skeleton" />
            </div>
        );
    }

    const IconMap = { Code2, Braces, Cpu, Coffee };

    return (
        <div className="sdd-languages">
            <p className="sdd-languages__label">Available now</p>
            <ul className="sdd-languages__list">
                {languages.map((lang) => {
                    const Icon = IconMap[lang.icon] || Code2;
                    return (
                        <li key={lang.name} className="sdd-languages__item">
                            <span className="sdd-languages__icon"><Icon size={16} /></span>
                            <span className="sdd-languages__name">{lang.name}</span>
                            {lang.badge && <span className="sdd-languages__badge">{lang.badge}</span>}
                        </li>
                    );
                })}
            </ul>
            <div className="sdd-languages__divider" />
            <p className="sdd-languages__soon">More languages coming soon…</p>
        </div>
    );
}

function HowItWorks() {
    const items = [
        { Icon: BookOpen, title: 'How CodeLearn works', desc: 'Our unique pair-learning method', href: '#how-it-works' },
        { Icon: UserPlus, title: 'Partner matching', desc: 'Find your perfect coding buddy', href: '#how-it-works' },
        { Icon: Flame, title: 'Streak system', desc: 'Daily habits for long-term growth', href: '#how-it-works' },
        { Icon: Gem, title: 'Gems & rewards', desc: 'Earn currency while you learn', href: '#how-it-works' },
    ];
    return (
        <div className="sdd-items">
            {items.map(({ Icon, title, desc, href }) => (
                <a key={title} href={href} className="sdd-item">
                    <div className="sdd-item__left">
                        <span className="sdd-item__icon"><Icon size={15} /></span>
                        <div className="sdd-item__text">
                            <p className="sdd-item__title">{title}</p>
                            <p className="sdd-item__desc">{desc}</p>
                        </div>
                    </div>
                    <ArrowRight size={13} className="sdd-item__arrow" />
                </a>
            ))}
        </div>
    );
}

function Community() {
    const items = [
        { Icon: BarChart3, title: 'Leaderboard', desc: 'See where you rank globally', href: '/leaderboard' },
        { Icon: MessageCircle, title: 'Discord server', desc: 'Join our vibrant 10k+ community', href: 'https://discord.com' },
        { Icon: FileText, title: 'Blog', desc: 'Learning tips and site updates', href: '/blog' },
        { Icon: Heart, title: 'Success stories', desc: 'How CodeLearn changed careers', href: '/stories' },
    ];
    return (
        <div className="sdd-items">
            {items.map(({ Icon, title, desc, href }) => (
                <a key={title} href={href} className="sdd-item">
                    <div className="sdd-item__left">
                        <span className="sdd-item__icon"><Icon size={15} /></span>
                        <div className="sdd-item__text">
                            <p className="sdd-item__title">{title}</p>
                            <p className="sdd-item__desc">{desc}</p>
                        </div>
                    </div>
                    <ArrowRight size={13} className="sdd-item__arrow" />
                </a>
            ))}
        </div>
    );
}

function NavItem({ title, children }) {
    return (
        <div className="sdd-wrapper">
            <button className="sdd-trigger">
                {title}
                <ChevronDown size={14} className="sdd-chevron" />
            </button>
            <div className="sdd-panel">
                {children}
            </div>
        </div>
    );
}

export default function ShiftingDropdown() {
    return (
        <div className="sdd-nav">
            <NavItem title="Languages">
                <Languages />
            </NavItem>

            <NavItem title="How it works">
                <HowItWorks />
            </NavItem>

            <NavItem title="Community">
                <Community />
            </NavItem>
        </div>
    );
}
