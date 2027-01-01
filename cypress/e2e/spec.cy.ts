describe('My First Test', () => {
  beforeEach(() => {
    cy.visit('/')
  });
  it('Should have title of my name.', () => {
    cy.title().should('eq', 'Hiroaki Yamamoto');
  });
  it('should display SNS buttons', () => {
    const snsLinks = cy.getSNSLinks();
    snsLinks.each((el) => {
      expect(el.find('[matFab][extended]')).is.ok;
      expect(el).is.visible;
    });
  });
  it('should display misc buttons', () => {
    const links = cy.getMiscLinks();
    links.each((el) => {
      expect(el.find('[matButton="elevated"]')).is.ok;
      expect(el).is.visible;
    });
  });
  it('taget=_blank vlun check', () => {
    cy.getTargetBlankLinks().each((el) => {
      const rel = el.attr('rel');
      const values = rel.split(/\s+/);
      expect(values).contains('noopener');
      expect(values).contains('noreferrer');
    });
  });
  it('GPG public key should be displayed', () => {
    const btn = cy.getMiscLinks().filter('[href="pubkey.gpg"]');
    btn.should('be.visible').invoke('removeAttr', 'target').click();
    cy.location('pathname').should('eq', '/pubkey.gpg');
    cy.readFile('public/pubkey.gpg', 'utf8').then((expectedKey) => {
      cy.get('pre').invoke('text').should('eq', expectedKey);
    });
  });
});
