/**
 *  @internal
 *  @module Utils
 */

import { CRUDItemsResponse, CursorDirection } from "../resources/CRUDResource.js";

const isListPage = (body: unknown): body is CRUDItemsResponse<unknown> => body instanceof Object && "hasMore" in body;

/**
 * Checks for a list page when the response body is wrapped as data in `{ status, data }`,
 * as some backends use that schema.
 */
const isWrappedListPage = (body: unknown): body is { data: CRUDItemsResponse<unknown> } =>
    body instanceof Object && "data" in body && isListPage(body.data);

const isAscending = (requestData: unknown) =>
    requestData instanceof Object &&
    "cursorDirection" in requestData &&
    requestData.cursorDirection === CursorDirection.ASC;

/**
 * Reverses the items of an ascending list page, so every page keeps the same display order.
 */
export const toPaginatedDisplayOrder = <ResponseBody>(body: ResponseBody, requestData: unknown): ResponseBody =>
    isAscending(requestData)
        ? isListPage(body)
            ? { ...body, items: [...body.items].reverse() }
            : isWrappedListPage(body)
              ? { ...body, data: { ...body.data, items: [...body.data.items].reverse() } }
              : body
        : body;
