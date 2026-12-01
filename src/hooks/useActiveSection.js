import { useState, useEffect } from 'react';

export function useActiveSection(sectionIds = [], routeKind = 'home') {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    if (routeKind !== 'home') return;

    const updateActive = () => {
      const scrollMarker = window.scrollY + 180;
      let current = sectionIds[0] || 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollMarker >= top) {
          current = id;
        }
      }

      if (current === 'expertise') current = 'about';
      if (['mobil', 'ipol', 'eastman', 'volta'].includes(current)) current = 'products';
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [sectionIds, routeKind]);

  return activeId;
}
