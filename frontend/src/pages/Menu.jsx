import React, { useState, useEffect, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  Flame,
  Star,
  Check,
  X,
  Clock,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { menuApi, categoryApi } from '../services/api';
import FoodCard from '../components/common/FoodCard';
import SectionHeader from '../components/common/SectionHeader';

const Menu = () => {
  const { onSelectFood } = useOutletContext();

  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All Items');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegFilter, setVegFilter] = useState('all'); // 'all', 'veg', 'non-veg'
  const [sortBy, setSortBy] = useState('bestseller'); // 'bestseller', 'price_asc', 'price_desc', 'rating'
  const [loading, setLoading] = useState(true);

  // Fetch menu and categories
  useEffect(() => {
    const fetchMenuData = async () => {
      setLoading(true);
      try {
        const [catRes, menuRes] = await Promise.all([
          categoryApi.getAll(),
          menuApi.getAll()
        ]);

        if (catRes.data) {
          setCategories([{ name: 'All Items', _id: 'all' }, ...catRes.data]);
        }
        if (menuRes.data) {
          setMenuItems(menuRes.data);
        }
      } catch (err) {
        console.error('Failed to load menu:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuData();
  }, []);

  // Filter and Sort Items Client-side for Instant Sub-Millisecond Response
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (item.isAvailable === false) return false;

      // Category filter
      if (selectedCategory !== 'All Items' && item.category !== selectedCategory) {
        return false;
      }

      // Veg / Non-Veg filter
      if (vegFilter === 'veg' && !item.isVeg) return false;
      if (vegFilter === 'non-veg' && item.isVeg) return false;

      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        const matchesIng = item.ingredients?.some((ing) =>
          ing.toLowerCase().includes(query)
        );
        if (!matchesName && !matchesDesc && !matchesCat && !matchesIng) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      // Default: bestsellers first
      if (a.isBestseller === b.isBestseller) return 0;
      return a.isBestseller ? -1 : 1;
    });
  }, [menuItems, selectedCategory, vegFilter, searchQuery, sortBy]);

  return (
    <div className="pt-24 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      {/* Hero Header */}
      <div className="text-center pt-8 max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-[0.3em] text-[#C8A45D] font-semibold block mb-2">
          Culinary Repertoire
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl font-medium text-white mb-4">
          Multi-Cuisine Menu
        </h1>
        <p className="text-sm sm:text-base text-[#C7C0B4] font-light">
          From fragrant clay-tandoor kebabs and slow dum biryanis to woodfired Tuscan pizzas and artisanal desserts.
        </p>
      </div>

      {/* Control Bar: Search, Diet Toggles & Sort */}
      <div className="bg-[#12100E] p-4 sm:p-6 rounded-sm border border-white/10 shadow-lg space-y-4">
        <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#8F877C] absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search dishes, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#171411] border border-white/10 rounded-full py-2 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-[#8F877C] focus:border-[#C8A45D]/50 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-[#8F877C] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Veg / Non-Veg Diet Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setVegFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                vegFilter === 'all'
                  ? 'bg-[#C8A45D] text-black border-[#C8A45D]/50'
                  : 'bg-[#171411] text-[#C7C0B4] border-white/10 hover:border-[#C8A45D]/50'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setVegFilter('veg')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                vegFilter === 'veg'
                  ? 'bg-emerald-500 text-black border-emerald-500 font-medium'
                  : 'bg-[#171411] text-[#C7C0B4] border-white/10 hover:border-emerald-500'
              }`}
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Veg Only</span>
            </button>
            <button
              onClick={() => setVegFilter('non-veg')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                vegFilter === 'non-veg'
                  ? 'bg-rose-500 text-white border-rose-500 font-medium'
                  : 'bg-[#171411] text-[#C7C0B4] border-white/10 hover:border-rose-500'
              }`}
            >
              <div className="w-2 h-2 rounded-full bg-rose-400" />
              <span>Non-Veg</span>
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#C8A45D]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#171411] border border-white/10 rounded-full py-1.5 px-3 text-xs text-white focus:border-[#C8A45D]/50 focus:outline-none [color-scheme:dark]"
            >
              <option value="bestseller">Recommended / Bestsellers</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Horizontal Scrolling Tabs */}
        <div className="pt-2 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat._id || cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-all border ${
                selectedCategory === cat.name
                  ? 'bg-[#C8A45D] text-black font-medium border-transparent shadow-lg'
                  : 'bg-[#171411] text-[#C7C0B4] border-white/10 hover:border-[#C8A45D]/50 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count & Active Filters */}
      <div className="flex items-center justify-between text-xs text-[#8F877C] px-1">
        <span>
          Showing <strong className="text-white">{filteredItems.length}</strong> items in{' '}
          <strong className="text-[#C8A45D]">{selectedCategory}</strong>
        </span>
        {(searchQuery || vegFilter !== 'all' || selectedCategory !== 'All Items') && (
          <button
            onClick={() => {
              setSearchQuery('');
              setVegFilter('all');
              setSelectedCategory('All Items');
            }}
            className="text-[#C8A45D] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Menu Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-80 bg-[#12100E] rounded-sm animate-pulse border border-white/10" />
          ))}
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <FoodCard
              key={item._id}
              item={item}
              onSelect={onSelectFood}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-20 bg-[#12100E] rounded-sm border border-white/10 p-8">
          <div className="w-16 h-16 rounded-full bg-[#C8A45D]/10 border border-[#C8A45D]/50/30 text-[#C8A45D] mx-auto flex items-center justify-center mb-4">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-medium text-white mb-2">No Dishes Found</h3>
          <p className="text-xs text-[#C7C0B4] max-w-sm mx-auto mb-6">
            We couldn't find any dishes matching your current search or diet criteria. Try resetting filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setVegFilter('all');
              setSelectedCategory('All Items');
            }}
            className="px-6 py-2.5 rounded-full bg-[#C8A45D] text-black font-semibold text-xs tracking-wider uppercase  transition-all"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;
