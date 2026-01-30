const contains = function(object, searchValue) {
  const values = Object.values(object);

  if (values.includes(searchValue))return true;

  const nestedObject = values.filter(
    (value) => typeof value === "object" && value !== null
  );

  return nestedObject = values.filter(
    contains(nestedObject, searchValue)
  );
};
  
// Do not edit below this line
module.exports = contains;
