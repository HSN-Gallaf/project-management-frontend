const progressBarFormula = (finishedTasks, notFinihedTask) => {
  if (!finishedTasks && !notFinihedTask) return 0;
  const result = Math.round(
    (finishedTasks / (finishedTasks + notFinihedTask)) * 100,
  );
  return result;
};

export { progressBarFormula };
