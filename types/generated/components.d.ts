import type { Schema, Attribute } from '@strapi/strapi';

export interface CtaSectionSchema extends Schema.Component {
  collectionName: 'components_cta_sections';
  info: {
    displayName: 'CTA Section';
    description: 'Call to action section';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    description: Attribute.Text;
    buttonText: Attribute.String;
    buttonLink: Attribute.String;
    backgroundColor: Attribute.String & Attribute.DefaultTo<'#1E3A5F'>;
  };
}

export interface HeroSectionSchema extends Schema.Component {
  collectionName: 'components_hero_sections';
  info: {
    displayName: 'Hero Section';
    description: 'Hero section with title, subtitle and background image';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    subtitle: Attribute.String;
    backgroundImage: Attribute.Media<'images'>;
    ctaText: Attribute.String;
    ctaLink: Attribute.String;
  };
}

export interface ImageGallerySchema extends Schema.Component {
  collectionName: 'components_image_galleries';
  info: {
    displayName: 'Image Gallery';
    description: 'Image gallery with multiple images';
  };
  attributes: {
    title: Attribute.String;
    images: Attribute.Media<'images', true>;
    columns: Attribute.Integer & Attribute.DefaultTo<3>;
  };
}

export interface ServicesGridSchema extends Schema.Component {
  collectionName: 'components_services_grids';
  info: {
    displayName: 'Services Grid';
    description: 'Grid of services';
  };
  attributes: {
    title: Attribute.String & Attribute.DefaultTo<'Our Services'>;
    category: Attribute.Enumeration<
      ['all', 'security', 'property', 'business', 'vehicle']
    > &
      Attribute.DefaultTo<'all'>;
    limit: Attribute.Integer & Attribute.DefaultTo<6>;
  };
}

export interface TextSectionSchema extends Schema.Component {
  collectionName: 'components_text_sections';
  info: {
    displayName: 'Text Section';
    description: 'Rich text content section';
  };
  attributes: {
    title: Attribute.String;
    content: Attribute.RichText;
    alignment: Attribute.Enumeration<['left', 'center', 'right']> &
      Attribute.DefaultTo<'left'>;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'cta-section.schema': CtaSectionSchema;
      'hero-section.schema': HeroSectionSchema;
      'image-gallery.schema': ImageGallerySchema;
      'services-grid.schema': ServicesGridSchema;
      'text-section.schema': TextSectionSchema;
    }
  }
}
