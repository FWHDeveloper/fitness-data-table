Q1 / Why did you structure the component the way you did?
I chose:
- Generic component <T> BECAUSE: it means that this component works with ANY data type. I define it once, use it everywhere.
  
- Signals/computed BECAUSE: compared to obeserables, signals are   are lazily evaluated it means  smth has to trigger the value to be read for the reactive system to be evaluated , also based over push and pull reactive system 

  
- Separate interfaces (IColumnDef, IUser) BECAUSE: if I dont sperate the concerns of  each interface willl overlap with other and for further extensions it better to have interface for specific models. 

Q2 / What trade-offs did you consciously make?

I chose in-memory filtering
INSTEAD OF lazy-loaded virtual scrolling
BECAUSE it's straightforword and works fine for typical data set(<5000 rows>)  
DOWNSIDE: this beacoms O(n) in termes of complexity with evry keystroke, causing UI lag.


Q3 / Where could this component break at scale?

for 10,000 rows it could break at scale leading to slow Dom rendering and potienal browser crashes , the fix is Dom virtualization(windowing) wich renders only visibile rows plusa buffer to reduce browser load.

Q4 / What would change if this needed to support both Angular AND React?

If I needed React to , I'd keep in core logic(Framework Agnostic) interfaces types , If I needed Angular  with angular I'd keep in core  singals and inputs 
to support both I would restructure the component into three layers: shared Core Logic &Framework-Specific State Management

Angular: Uses Signals and React I'll rather use Hooks and  Shared Type Definitions

Q5 / Describe one specific bug or edge case you encountered and how you fixed it.

If the `activity` field is undefined for some users, 
searching triggers false positives. `String(undefined)` converts to `"undefined"`, 
matching any search for that literal string.

root cause :  No null coalescing before string conversion.
fix  Add a guard clause:
```typescript
return this.sortedData().filter(row => 
  this.columns().some(col => {
    const value = row[col.field];
    if (value == null) return false;
    return String(value).toLowerCase().includes(term);
  })
);

