describe('Sanity Check', () => {
  test('Jest & JSDOM are alive', () => {
    expect(true).toBe(true);
    expect(window).toBeDefined();
    expect(document).toBeDefined();
  });
});
