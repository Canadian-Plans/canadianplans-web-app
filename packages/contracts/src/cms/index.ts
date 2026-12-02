/**
 * Browser-safe CMS schema export (PLATFORM_CONTEXT.md §4a). Import via
 * `@canadian-plans/contracts/cms`, never from the package root, so apps that
 * only need Zod contracts are not forced to bundle the Sanity Studio schema
 * builder.
 */
export {
  DOCUMENT_CHECKLIST_VALUES,
  PRODUCT_TYPE_VALUES,
  SERVICE_VALUES,
  AUDIENCE_VALUES,
  SINGLETON_DOCUMENT_TYPES,
  documentTypes,
  pageSectionTypes,
  objectTypes,
  schemaTypes,
  type DocumentChecklistValue,
  type ProductType,
  type ServiceValue,
  type AudienceValue,
} from './schema-types';
export {
  GUIDE_BLOCK_TYPES,
  GUIDE_TOPIC_VALUES,
  guideDocumentTypes,
  guideObjectTypes,
  type GuideTopicValue,
} from './guide-schema-types';
