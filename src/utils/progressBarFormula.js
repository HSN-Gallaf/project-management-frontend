const progressBarFormula = (finishedTasks, notFinihedTask) => {
  const result = Math.round(
    (finishedTasks / (finishedTasks + notFinihedTask)) * 100,
  );
  return result;
};

export { progressBarFormula };
