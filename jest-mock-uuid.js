module.exports = {
  v4: () => 'mocked-uuid-' + Math.random().toString(36).substr(2, 9),
};
