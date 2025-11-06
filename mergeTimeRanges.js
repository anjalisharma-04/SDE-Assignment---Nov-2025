

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = ranges[0];

  for (let i = 1; i < ranges.length; i++) {
    const [currStart, currEnd] = current;
    const [nextStart, nextEnd] = ranges[i];

    if (nextStart <= currEnd || nextStart - currEnd <= threshold) {
      current = [currStart, Math.max(currEnd, nextEnd)];
    } else {
      merged.push(current);
      current = ranges[i];
    }
  }

  merged.push(current);
  return merged;
};


module.exports = {
  mergeTimeRanges
};


