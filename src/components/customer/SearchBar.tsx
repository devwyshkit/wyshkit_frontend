import React, { useState, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Search, X, Filter, Mic, Camera, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface SearchSuggestion {
  id: string;
  text: string;
  type: 'product' | 'category' | 'vendor' | 'trending';
  count?: number;
}

interface SearchFilter {
  id: string;
  label: string;
  value: string;
  active?: boolean;
}

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (query: string, filters?: SearchFilter[]) => void;
  onVoiceSearch?: () => void;
  onImageSearch?: () => void;
  suggestions?: SearchSuggestion[];
  recentSearches?: string[];
  trendingSearches?: string[];
  filters?: SearchFilter[];
  onFilterChange?: (filters: SearchFilter[]) => void;
  showFilters?: boolean;
  showVoiceSearch?: boolean;
  showImageSearch?: boolean;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search products, categories, vendors...",
  value = "",
  onChange,
  onSearch,
  onVoiceSearch,
  onImageSearch,
  suggestions = [],
  recentSearches = [],
  trendingSearches = [],
  filters = [],
  onFilterChange,
  showFilters = true,
  showVoiceSearch = true,
  showImageSearch = true,
  className
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<SearchFilter[]>(
    filters?.filter(f => f.active)
  );
  const [inputValue, setInputValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange?.(newValue);
    
    if (newValue?.length > 0) {
      setIsOpen(true);
    }
  };

  const handleSearch = () => {
    onSearch?.(inputValue, activeFilters);
    setIsOpen(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setInputValue(suggestion.text);
    onChange?.(suggestion.text);
    onSearch?.(suggestion.text, activeFilters);
    setIsOpen(false);
  };

  const handleRecentSearchClick = (search: string) => {
    setInputValue(search);
    onChange?.(search);
    onSearch?.(search, activeFilters);
    setIsOpen(false);
  };

  const handleTrendingSearchClick = (search: string) => {
    setInputValue(search);
    onChange?.(search);
    onSearch?.(search, activeFilters);
    setIsOpen(false);
  };

  const toggleFilter = (filter: SearchFilter) => {
    const newActiveFilters = activeFilters?.some(f => f.id === filter.id)
      ? activeFilters?.filter(f => f.id !== filter.id)
      : [...activeFilters, { ...filter, active: true }];
    
    setActiveFilters(newActiveFilters);
    onFilterChange?.(newActiveFilters);
  };

  const clearFilters = () => {
    setActiveFilters([]);
    onFilterChange?.([]);
  };

  const clearSearch = () => {
    setInputValue("");
    onChange?.("");
    inputRef.current?.focus();
  };

  const getSuggestionIcon = (type: SearchSuggestion['type']) => {
    switch (type) {
      case 'product': return '🛍️';
      case 'category': return '📂';
      case 'vendor': return '🏪';
      case 'trending': return '🔥';
      default: return '🔍';
    }
  };

  return (
    <div className={cn("relative w-full", className)}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          onFocus={() => setIsOpen(true)}
          className="pl-10 pr-20"
        />
        
        {/* Action Buttons */}
        <div className="absolute right-1 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
          {inputValue && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={clearSearch}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          
          {showVoiceSearch && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={onVoiceSearch}
              title="Voice Search"
            >
              <Mic className="h-3 w-3" />
            </Button>
          )}
          
          {showImageSearch && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={onImageSearch}
              title="Image Search"
            >
              <Camera className="h-3 w-3" />
            </Button>
          )}
          
          <Button
            variant="default"
            size="sm"
            className="h-6 px-2"
            onClick={handleSearch}
          >
            Search
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {activeFilters?.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {activeFilters?.map((filter) => (
            <Badge
              key={filter.id}
              variant="secondary"
              className="cursor-pointer"
              onClick={() => toggleFilter(filter)}
            >
              {filter.label}
              <X className="h-3 w-3 ml-1" />
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="h-5 px-1 text-xs"
            onClick={clearFilters}
          >
            Clear All
          </Button>
        </div>
      )}

      {/* Suggestions Dropdown */}
      {isOpen && (suggestions?.length > 0 || recentSearches?.length > 0 || trendingSearches?.length > 0) && (
        <Card ref={suggestionsRef} className="absolute top-full left-0 right-0 mt-1 z-50 max-h-96 overflow-y-auto">
          <CardContent className="p-0">
            {/* Suggestions */}
            {suggestions?.length > 0 && (
              <div className="p-2">
                <div className="text-xs font-medium text-muted-foreground mb-2 px-2">
                  Suggestions
                </div>
                {suggestions?.map((suggestion) => (
                  <div
                    key={suggestion.id}
                    className="flex items-center justify-between p-2 hover:bg-muted rounded cursor-pointer"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{getSuggestionIcon(suggestion.type)}</span>
                      <span className="text-sm">{suggestion.text}</span>
                    </div>
                    {suggestion.count && (
                      <Badge variant="outline" className="text-xs">
                        {suggestion.count}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Recent Searches */}
            {recentSearches?.length > 0 && (
              <div className="p-2 border-t">
                <div className="text-xs font-medium text-muted-foreground mb-2 px-2">
                  Recent Searches
                </div>
                {recentSearches?.map((search, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-2 hover:bg-muted rounded cursor-pointer"
                    onClick={() => handleRecentSearchClick(search)}
                  >
                    <Search className="h-3 w-3 text-muted-foreground" />
                    <span className="text-sm">{search}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Trending Searches */}
            {trendingSearches?.length > 0 && (
              <div className="p-2 border-t">
                <div className="text-xs font-medium text-muted-foreground mb-2 px-2 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  Trending
                </div>
                {trendingSearches?.map((search, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 p-2 hover:bg-muted rounded cursor-pointer"
                    onClick={() => handleTrendingSearchClick(search)}
                  >
                    <span className="text-sm font-medium text-primary">#{index + 1}</span>
                    <span className="text-sm">{search}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Filters */}
            {showFilters && filters?.length > 0 && (
              <div className="p-2 border-t">
                <div className="text-xs font-medium text-muted-foreground mb-2 px-2 flex items-center gap-1">
                  <Filter className="h-3 w-3" />
                  Filters
                </div>
                <div className="flex flex-wrap gap-1 px-2">
                  {filters?.map((filter) => (
                    <Badge
                      key={filter.id}
                      variant={activeFilters?.some(f => f.id === filter.id) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleFilter(filter)}
                    >
                      {filter.label}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
