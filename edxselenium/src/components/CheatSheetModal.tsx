import React, { useState, useEffect, useRef } from 'react';
import { X, Copy, Check, TestTube2 } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Locators & Browser Actions',
    items: [
      { cmd: 'By.id("checkout") -> By.cssSelector("[data-testid]")', desc: 'Prefer ID/data-testid/CSS over brittle absolute XPath' },
      { cmd: 'with(By.tagName("input")).below(label)', desc: 'Selenium 4 Relative Locators for visual adjacency' },
      { cmd: 'element.getShadowRoot().findElement(...)', desc: 'Traverse open Shadow DOM cleanly in Selenium 4' },
      { cmd: 'new Select(el).selectByVisibleText("US")', desc: 'Native <select> dropdown selection helper' }
    ]
  },
  {
    title: 'Synchronization & Waits',
    items: [
      { cmd: 'new WebDriverWait(driver, Duration.ofSeconds(10))', desc: 'Always use Explicit Waits — never Thread.sleep()' },
      { cmd: 'ExpectedConditions.elementToBeClickable(locator)', desc: 'Wait for both visible AND enabled before clicking' },
      { cmd: 'new FluentWait<>(driver).pollingEvery(250ms).ignoring(...)', desc: 'Custom polling & ignored exceptions for dynamic SPAs' },
      { cmd: 'driver.manage().timeouts().implicitlyWait(0s)', desc: 'Never mix Implicit + Explicit waits (timeout blowout!)' }
    ]
  },
  {
    title: 'POM, ThreadLocal & Hybrid Auth',
    items: [
      { cmd: 'private static final ThreadLocal<WebDriver> TL', desc: 'Thread-safe browser isolation for parallel runs' },
      { cmd: 'By locators in POM; assert() in tests', desc: 'Clean POM separation — avoid lazy PageFactory stale bugs' },
      { cmd: 'driver.manage().addCookie(authCookie)', desc: 'Sub-second auth bypass after REST API login' },
      { cmd: 'PageLoadStrategy.EAGER', desc: 'Stop waiting for slow third-party images/ads' }
    ]
  },
  {
    title: 'BiDi, Grid 4 & CI/CD',
    items: [
      { cmd: 'new RemoteWebDriver(gridUrl, chromeOptions)', desc: 'Route tests through Selenium Grid 4 Router' },
      { cmd: 'SE_NODE_MAX_SESSIONS=4 + shm_size: 2gb', desc: 'Prevent Chrome /dev/shm crashes inside Docker' },
      { cmd: 'DevTools / BiDi Log & Network Interception', desc: 'Capture JS console errors & mock flaky APIs' },
      { cmd: 'mvn test -Dsurefire.suiteXmlFiles=parallel.xml', desc: 'CI parallel matrix with Allure failure screenshots' }
    ]
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sounds.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const copy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      sounds.playSuccess();
      setCopiedCmd(cmd);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedCmd(null);
        copyTimerRef.current = null;
      }, 1500);
    } catch {
      sounds.playError();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={() => {
        sounds.playClick();
        onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sel-cheatsheet-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[85vh] bg-[#09120e] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <TestTube2 className="w-5 h-5 text-green-400" />
            <div>
              <h2 id="sel-cheatsheet-title" className="text-base font-bold text-white">
                Selenium 4 Production Cheat Sheet
              </h2>
              <p className="text-xs text-slate-400">Click any pattern to copy directly to clipboard</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close cheat sheet"
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-green-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    type="button"
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-green-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-teal-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-green-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-green-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
