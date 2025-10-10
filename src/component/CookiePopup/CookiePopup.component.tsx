/**
 * ScandiPWA - Progressive Web App for Magento
 *
 * Copyright © Scandiweb, Inc. All rights reserved.
 * See LICENSE for license details.
 *
 * @license OSL-3.0 (Open Software License ("OSL") v. 3.0)
 * @package scandipwa/scandipwa
 * @link https://github.com/scandipwa/scandipwa
 */

import { PureComponent } from 'react';

import Link from 'Component/Link';
import { ReactElement } from 'Type/Common.type';
import BrowserDatabase from 'Util/BrowserDatabase';
import { ONE_MONTH_IN_SECONDS } from 'Util/Request/Config';

import { COOKIE_POPUP } from './CookiePopup.config';
import { CookiePopupComponentProps, CookiePopupComponentState } from './CookiePopup.type';

import './CookiePopup.style';

/** @namespace ScandipwaDemo/Component/CookiePopup/Component */
export class CookiePopupComponent extends PureComponent<CookiePopupComponentProps, CookiePopupComponentState> {
    state: CookiePopupComponentState = {
        isAccepted: this.getAcceptCookieValue(),
    };

    // eslint-disable-next-line @scandipwa/scandipwa-guidelines/only-render-in-component
    getAcceptCookieValue(): boolean {
        const { code } = this.props;
        const param = `${ COOKIE_POPUP }_${ code }`;

        return !!BrowserDatabase.getItem(param);
    }

    // eslint-disable-next-line @scandipwa/scandipwa-guidelines/only-render-in-component
    acceptCookies = (): void => {
        const { code } = this.props;
        const param = `${ COOKIE_POPUP }_${ code }`;

        BrowserDatabase.setItem(true, param, ONE_MONTH_IN_SECONDS);
        this.setState({ isAccepted: true });
    };

    renderCookieLink(): ReactElement {
        const { cookieLink } = this.props;

        if (!cookieLink) {
            return null;
        }

        return (
            <Link
              block="CookiePopup"
              elem="Link"
              to={ cookieLink }
            >
                { __('Learn more') }
            </Link>
        );
    }

    renderIcon(): ReactElement {
        return (
            <div block="CookiePopup" elem="Icon">
                🍪
            </div>
        );
    }

    renderCookieText(): ReactElement {
        const { cookieText } = this.props;

        return (
            <div block="CookiePopup" elem="TextContainer">
                <h3 block="CookiePopup" elem="Title">
                    { __('We use cookies') }
                </h3>
                <p block="CookiePopup" elem="Content">
                    { cookieText }
                </p>
                { this.renderCookieLink() }
            </div>
        );
    }

    renderCTA(): ReactElement {
        return (
            <button
              block="CookiePopup"
              elem="CTA"
              onClick={ this.acceptCookies }
              type="button"
            >
                { __('Accept Cookies') }
            </button>
        );
    }

    renderOverlay(): ReactElement {
        return (
            <div
              block="CookiePopup"
              elem="Overlay"
            />
        );
    }

    render(): ReactElement {
        const { cookieText } = this.props;
        const { isAccepted } = this.state;

        if (!cookieText || isAccepted) {
            return null;
        }

        return (
            <>
                { this.renderOverlay() }
                <div block="CookiePopup" elem="Modal">
                    <div block="CookiePopup" elem="Content-Wrapper">
                        { this.renderIcon() }
                        { this.renderCookieText() }
                        { this.renderCTA() }
                    </div>
                </div>
            </>
        );
    }
}

export default CookiePopupComponent;
