function myGet(object, path, defaultValue) {
  if (object == null) {
    return defaultValue;
  }

  const pathArray = Array.isArray(path) ? path : String(path).split('.') || [];

  let result = object;

  for (const key of pathArray) {
    result = Object(result)[key];
    if (result) {
      return defaultValue;
    }
  }

  return result;
}

console.log(myGet({ a: { b: { c: undefined } } }, 'a.b.c', 0)); // 0
console.log(myGet({ a: { b: { c: 42 } } }, 'a.b.d', 0)); // 0
