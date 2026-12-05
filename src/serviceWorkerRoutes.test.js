import { isAppNavigation, isExcludedPath } from './serviceWorkerRoutes';

const navigateTo = (path) => ({
  request: { mode: 'navigate' },
  url: new URL(`https://dariozubaray.github.io${path}`),
});

describe('isExcludedPath', () => {
  it('excludes the other GitHub Pages project', () => {
    expect(isExcludedPath('/Proyecto-Final')).toBe(true);
    expect(isExcludedPath('/Proyecto-Final/')).toBe(true);
    expect(isExcludedPath('/Proyecto-Final/sub/page')).toBe(true);
  });

  it('does not exclude portfolio paths or similarly named paths', () => {
    expect(isExcludedPath('/')).toBe(false);
    expect(isExcludedPath('/blog')).toBe(false);
    expect(isExcludedPath('/Proyecto-Final-Demo')).toBe(false);
    expect(isExcludedPath('/proyecto-final')).toBe(false);
  });
});

describe('isAppNavigation', () => {
  it('handles portfolio navigations', () => {
    expect(isAppNavigation(navigateTo('/'))).toBe(true);
    expect(isAppNavigation(navigateTo('/blog'))).toBe(true);
    expect(isAppNavigation(navigateTo('/flappy-wiu'))).toBe(true);
  });

  it('does not handle other project navigations', () => {
    expect(isAppNavigation(navigateTo('/Proyecto-Final'))).toBe(false);
    expect(isAppNavigation(navigateTo('/Proyecto-Final/'))).toBe(false);
    expect(isAppNavigation(navigateTo('/Proyecto-Final/nested/page'))).toBe(false);
  });

  it('skips non-navigations, internal paths and file URLs', () => {
    expect(
      isAppNavigation({
        request: { mode: 'same-origin' },
        url: new URL('https://dariozubaray.github.io/blog'),
      })
    ).toBe(false);
    expect(isAppNavigation(navigateTo('/_internal'))).toBe(false);
    expect(isAppNavigation(navigateTo('/static/js/main.js'))).toBe(false);
  });
});
