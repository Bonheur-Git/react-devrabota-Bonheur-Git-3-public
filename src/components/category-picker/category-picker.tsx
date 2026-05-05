import { useAppDispatch, useAppSelector } from '../../hooks';
import { changeCategory } from '../../store/app-slice';
import { Category, CATEGORY_LABELS } from '../../const';
import type { CategoryType } from '../../const';

function CategoryPicker() {
  const currentCategory = useAppSelector(
    (state) => state.app.currentCategory
  );
  const dispatch = useAppDispatch();

  const handleCategoryClick = (category: CategoryType) => {
    dispatch(changeCategory(category));
  };

  return (
    <div className="category-picker">
      <div className="category-picker__list">
        {Object.values(Category).map((value) => (
          <button
            key={value}
            className={`cat-tab${currentCategory === value ? ' is-active' : ''}`}
            onClick={() => handleCategoryClick(value as CategoryType)}
          >
            {CATEGORY_LABELS[value as CategoryType]}
          </button>
        ))}
      </div>
    </div>
  );
}

export { CategoryPicker };