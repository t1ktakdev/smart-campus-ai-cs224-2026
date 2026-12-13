const CampusModel = (() => {
  function isSnapshot(value) {
    return Boolean(value && Array.isArray(value.rooms) && value.rooms.length &&
      value.rooms.every(room => room && typeof room.id === 'string' &&
        typeof room.building === 'string' && typeof room.type === 'string' &&
        ['temperature', 'co2', 'energy', 'baseline', 'occupancy'].every(key => Number.isFinite(room[key])) &&
        Array.isArray(room.history) && room.history.every(Number.isFinite)) &&
      Array.isArray(value.devices) && value.devices.every(d => d && typeof d.id === 'string' && typeof d.room === 'string') &&
      Array.isArray(value.incidents) && value.incidents.every(item => item && Number.isSafeInteger(item.id)) &&
      Number.isSafeInteger(value.nextId) && value.nextId > 0 &&
      Array.isArray(value.energyHistory) && value.energyHistory.every(Number.isFinite));
  }

  function demoRole(value) {
    if (!value || !['Administrator', 'Engineer', 'Operator'].includes(value.role)) return null;
    if (typeof value.username !== 'string' || !value.username.trim()) return null;
    return { role: value.role, username: value.username.trim().slice(0, 40) };
  }

  function filterNotices(notices, level, query) {
    const text = query.trim().toLowerCase();
    return notices.filter(row => (level === 'all' || level === row.level) &&
      (row.title + ' ' + row.room).toLowerCase().includes(text));
  }

  return { isSnapshot, demoRole, filterNotices };
})();
if (typeof module !== 'undefined') module.exports = CampusModel;
