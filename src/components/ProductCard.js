'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import PerfumeBottlePlaceholder from './PerfumeBottlePlaceholder';
import { Plus, Check } from 'lucide-react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [selectedSize] = useState('50ml');
  const [added, setAdded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [, setIsHovered] = useState(false);

  const defaultSizeObj = product.sizes.find((s) => s.size === selectedSize) || product.sizes[0];
  const isOnSale = Boolean(
    defaultSizeObj?.originalPrice && defaultSizeObj.originalPrice > defaultSizeObj.price
  );
  const hasImages = product.images && product.images.length > 0 && !imageFailed;
  const primaryImage = product.images?.[0];

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedSize, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'var(--transition)',
        position: 'relative',
      }}
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Bottle Presentation & Link */}
      <Link href={`/products/${product.slug}`} style={{ display: 'block', position: 'relative' }}>
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '4 / 5',
            backgroundColor: 'var(--color-bg-alt)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {isOnSale && (
            <span
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                zIndex: 2,
                backgroundColor: '#b91c1c',
                color: '#FFFFFF',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '3px 8px',
                borderRadius: 'var(--radius-sm)',
                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.14)',
              }}
            >
              Sale
            </span>
          )}
          {hasImages ? (
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              style={{
                objectFit: 'cover',
                transition: 'transform 0.4s ease',
              }}
              onError={() => setImageFailed(true)}
            />
          ) : (
            <PerfumeBottlePlaceholder name={product.name} />
          )}
        </div>
      </Link>

      {/* Product Information Body */}
      <div
        className="product-card-body"
        style={{
          padding: 'clamp(12px, 3vw, 18px)',
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
        }}
      >
        <span
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--color-primary)',
            fontWeight: 600,
            marginBottom: '3px',
            display: 'block',
          }}
        >
          {product.family}
        </span>

        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)',
            margin: '0 0 3px',
            color: 'var(--color-text-main)',
            fontWeight: 500,
            lineHeight: 1.2,
          }}
        >
          <Link
            href={`/products/${product.slug}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            {product.name}
          </Link>
        </h3>

        {/* Olfactory Inspiration / Reminds Me Of Badge */}
        {product.inspiration ? (
          <div
            style={{
              minHeight: '26px',
              display: 'flex',
              alignItems: 'center',
              margin: '3px 0 8px',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: '0.72rem',
                color: 'var(--color-primary)',
                backgroundColor: 'var(--color-bg-alt)',
                padding: '3px 8px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                fontWeight: 500,
                letterSpacing: '0.01em',
                lineHeight: 1.3,
                maxWidth: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
              title={product.inspiration}
            >
              {product.inspiration}
            </span>
          </div>
        ) : (
          <div style={{ height: '26px', margin: '3px 0 8px' }} />
        )}

        <p
          style={{
            fontSize: '0.78rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.35,
            margin: '0 0 10px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '2.4em',
          }}
        >
          {product.subtitle}
        </p>

        {/* Price & Action Area: Clean responsive layout with zero awkward stacking */}
        <div
          className="product-card-footer"
          style={{
            marginTop: 'auto',
            paddingTop: '12px',
            borderTop: '1px solid var(--color-border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          {/* Price Container */}
          <div style={{ flex: '1 1 auto', minWidth: 0, lineHeight: 1.2 }}>
            <span
              style={{
                fontSize: 'clamp(0.95rem, 2.8vw, 1.15rem)',
                fontWeight: 700,
                color: 'var(--color-primary)',
                fontFamily: 'var(--font-sans)',
                display: 'block',
                letterSpacing: '-0.01em',
                whiteSpace: 'nowrap',
              }}
            >
              Rs. {defaultSizeObj.price.toLocaleString()}
            </span>
            {defaultSizeObj.originalPrice && (
              <span
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--color-text-muted)',
                  textDecoration: 'line-through',
                  fontWeight: 500,
                  display: 'block',
                  whiteSpace: 'nowrap',
                  marginTop: '1px',
                }}
              >
                Rs. {defaultSizeObj.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            type="button"
            className="btn btn-primary"
            style={{
              flexShrink: 0,
              padding: '6px 11px',
              fontSize: '0.78rem',
              fontWeight: 600,
              gap: '4px',
              borderRadius: 'var(--radius-sm)',
              height: '34px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              whiteSpace: 'nowrap',
            }}
            aria-label={`Add ${product.name} to bag`}
          >
            {added ? (
              <>
                <Check size={14} /> Added
              </>
            ) : (
              <>
                <Plus size={14} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
